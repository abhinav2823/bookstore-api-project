const Book = require('../models/book');


const getAllBooks = async (req, res) => {
    try{
        const allBooks = await Book.find({});
        if(allBooks?.length > 0){
            res.status(200).json({
                success: true,
                message: "List of books fetched successfully",
                data: allBooks,
            });
        }
        else{
            res.status(404).json({
                success: false,
                message: "No books found in the collection"
            });
        }
    } catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Something went wrong! Please try again"
        })
    }
};

const getSingleBookByID = async (req, res) => {
    try{
        const getCurrentBookId = req.params.id;
        const bookDetailsbyId = await Book.findById(getCurrentBookId);

        if(!bookDetailsbyId){
            res.status(404).json({
                success: false,
                message : `Book with id ${getCurrentBookId} not found`
            });
        }
        else{
            res.status(200).json({
                success: true,
                data: bookDetailsbyId
            });
        }
    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
};

const addNewBook = async (req, res) => {
    try{
        const newBookFormData = req.body;
        const newlyCreatedBook = await Book.create(newBookFormData);
        if(newBookFormData){
            res.status(201).json({
                success: true,
                message: "Book added successfully",
                data: newlyCreatedBook
            });
        } 
    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Something went wrong! Please try again"
        })
    }
};


const updateBook = async (req, res) => {
    try{
        const updatedBookFormData = req.body;
        const getCurrentBookId = req.params.id;

        const updatedBook = await Book.findByIdAndUpdate(getCurrentBookId,
            updatedBookFormData,
            {
                new: true,
            }
        );

        if(!updatedBook){
            res.status(404).json({
                success:false,
                message: "Book with thsi id is not found"
            });
        } else{
            res.status(200).json({
                success: true,
                message: `Book with id ${getCurrentBookId} is updated successfully`,
                data: updatedBook
            });
        }

    } catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
};

const deleteBook = async (req, res) => {
    try{
        const getCurrentBookId = req.params.id;
        const deletedBook = await Book.findByIdAndDelete(getCurrentBookId);

        if(!deletedBook){
            res.status(404).json({
                success:false,
                message: "Book not found"
            });
        }
        else{
            res.status(200).json({
                success: true,
                message: `Book with id ${getCurrentBookId} is deleted successfully`,
                data: deletedBook
            })
        }

    } catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}


module.exports = { getAllBooks, getSingleBookByID ,addNewBook, updateBook, deleteBook };