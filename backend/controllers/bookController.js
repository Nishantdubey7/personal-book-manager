import Book from "../models/Book.js";

const VALID_STATUSES = ["want_to_read", "reading", "completed"];

// @desc    Get all books for the logged-in user (with search/filter)
// @route   GET /api/books
// @access  Private
export const getBooks = async (req, res, next) => {
  try {
    const { status, tag, search } = req.query;
    const query = { user: req.user._id };

    if (status && VALID_STATUSES.includes(status)) {
      query.status = status;
    }

    if (tag) {
      query.tags = tag.toLowerCase();
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
        { tags: { $regex: search, $options: "i" } },
      ];
    }

    const books = await Book.find(query).sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: books.length, data: { books } });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard stats for logged-in user
// @route   GET /api/books/stats
// @access  Private
export const getStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const [total, wantToRead, reading, completed, allTags] = await Promise.all([
      Book.countDocuments({ user: userId }),
      Book.countDocuments({ user: userId, status: "want_to_read" }),
      Book.countDocuments({ user: userId, status: "reading" }),
      Book.countDocuments({ user: userId, status: "completed" }),
      Book.distinct("tags", { user: userId }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        total,
        wantToRead,
        reading,
        completed,
        tags: allTags.sort(),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single book
// @route   GET /api/books/:id
// @access  Private
export const getBook = async (req, res, next) => {
  try {
    const book = await Book.findOne({ _id: req.params.id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    res.status(200).json({ success: true, data: { book } });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new book
// @route   POST /api/books
// @access  Private
export const createBook = async (req, res, next) => {
  try {
    const { title, author, tags, status, notes, rating, coverColor } = req.body;

    if (!title || !author) {
      return res.status(400).json({ success: false, message: "Title and author are required" });
    }

    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    const book = await Book.create({
      user: req.user._id,
      title,
      author,
      tags,
      status,
      notes,
      rating,
      coverColor,
    });

    res.status(201).json({ success: true, message: "Book added to your collection", data: { book } });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Private
export const updateBook = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    let book = await Book.findOne({ _id: req.params.id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    const allowedFields = ["title", "author", "tags", "status", "notes", "rating", "coverColor"];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        book[field] = req.body[field];
      }
    });

    await book.save();

    res.status(200).json({ success: true, message: "Book updated", data: { book } });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Private
export const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    res.status(200).json({ success: true, message: "Book removed from your collection", data: { id: req.params.id } });
  } catch (error) {
    next(error);
  }
};
