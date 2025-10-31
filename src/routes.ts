import { Router } from "express"
import { getDb } from "./mongo"
import { ObjectId } from "mongodb";
import { Book } from "./types";
import { error } from "console";

const router = Router();
const colleccion = () => {return getDb().collection('books');}
const errMessageTittle = "titulo debe ser un string"
const errMessageAuth =    "Autor debe ser un string"
const errMessagePage =    "paginas debe ser un numero positivo"


router.post('/', async (req, res)=>{
    try {
        const Title = req.body?.title;
        const Author = req.body?.author;
        const Pages = req.body?.pages;
        const mesageError:string[] = []
        if(typeof(Title)!="string"){
            mesageError.push(errMessageTittle)
        }
        if(typeof(Author)!="string"){
            mesageError.push(errMessageAuth)
        }
        if(Pages<0 || typeof(Pages) !="number"){
            mesageError.push(errMessagePage)
        }
        if(mesageError.length>0){
            res.status(400).json(mesageError)
        }else{
            const book:Book = {
                title: Title,
                author: Author,
                pages: Pages,
                createdAt: new Date(),
                updatedAt: new Date()
            }
            const result = await colleccion().insertOne(book)
            const idMongo = result.insertedId
            const personaCreada = await colleccion().findOne({_id: idMongo})
            res.status(201).json(personaCreada)
        }
    } catch (error) {
        res.status(400).json(error)
    }
})

router.get("/", async (req, res)=>{
    try {
        const books = await colleccion().find().toArray();
        console.log(books);
        res.json(books);
    } catch (error) {
        res.status(404).json(error)
    }
})

router.put('/:id', async (req, res)=>{
    try {
        const Title = req.body?.title;
        const Author = req.body?.author;
        const Pages = req.body?.pages;
        const mesageError:string[] = []
        if(Title && typeof(Title)!="string"){
            mesageError.push(errMessageTittle)
        }
        if(Author && typeof(Author)!="string"){
            mesageError.push(errMessageAuth)
        }
        if(Pages && (Pages<0 || typeof(Pages) !="number")){
            mesageError.push(errMessagePage)
        }
        if(mesageError.length>0){
            res.status(400).json(mesageError)
        }else{
            const book:Book|null = await colleccion().findOne<Book>({_id: new ObjectId(req.params.id)})

            if (!book) {
                res.status(404).json({message: "Book not found"})
            }else{
                if(Title){
                    book.title = Title
                }
                if(Author){
                    book.author = Author
                }
                if(Pages){
                    book.pages = Pages
                }
                book.updatedAt=new Date();
                console.log(book)
            const result = await colleccion().updateOne(
                {_id: new ObjectId(req.params.id)},
                {$set: book}
            )
            const book2:Book|null = await colleccion().findOne<Book>({_id: new ObjectId(req.params.id)})
            res.status(201).json({Resultado: result, libro: book2})
            }
        }
        
    } catch (error) {
        res.status(404).json(error)
    }    
})

router.delete('/books/:id', async (req, res)=>{
    try {
        const result = await colleccion().deleteOne({
            _id: new ObjectId(req.params?.id)
        })
        res.status(201).json({result})
    } catch (error) {
        res.status(404).json(error)
    }
})

export default router;