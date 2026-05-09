const Product = require('../models/Product');

// GET /api/v1/products
exports.getAllProducts = async (req, res, next) => {
  try {
    const { category, minPrice, maxPrice, search, page = 1, limit = 10 } = req.query;

    const filter = { isActive: true };

    if (category) filter.category = category.toLowerCase();
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search) {
      filter.$text = { $search: search };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.status(200).json({
      status: 'success',
      results: products.length,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
      data: { products },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/products/:id
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate('createdBy', 'name email');

    if (!product || !product.isActive) {
      return res.status(404).json({
        status: 'error',
        message: 'Produto não encontrado.',
      });
    }

    res.status(200).json({
      status: 'success',
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/v1/products
exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      status: 'success',
      message: 'Produto criado com sucesso.',
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/v1/products/:id
exports.updateProduct = async (req, res, next) => {
  try {
    // Remove campos que não devem ser atualizados via body
    const { createdBy, ...updateData } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Produto não encontrado.',
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Produto atualizado com sucesso.',
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/v1/products/:id  (soft delete)
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Produto não encontrado.',
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Produto removido com sucesso.',
    });
  } catch (error) {
    next(error);
  }
};
