import { Request, Response } from 'express';
import { supabase } from '../utils/db';
import { Article } from '../models/article';



export const getAllArticles = async (req: Request, res: Response) => {
    const {tag,date} = req.query;

    let query = supabase.from('articles').select('*');

    if (tag) {
        query = query.contains('tags', {tag});
    }
    if (date) {
        query = query.gte('published_at', date as string);
    }

    const {data, error} = await query.order('published_at', {ascending: false});

    if (error) {
        res.status(500).json({error: error.message});
    }

    res.status(200).json(data);
}


export const getArticleById = async (req: Request, res: Response) => {
    const {id} = req.params;

    const {data, error} = await supabase.from('articles').select('*').eq('id', id).single();

    if (error) {
        res.status(500).json({error: error.message});
    }

    res.status(200).json(data);

}
 export const createArticle = async (req: Request, res: Response) => {
    const {title,content,tag} = req.body;

    const {data,error} = await supabase.from('articles').insert(
        [title,content,tag]
    )
    if (error) return res.status(500).json({error: error.message})


    res.status(200).json(data)


 }

 export const updateArticle = async (req: Request, res: Response) => {
    const {id} = req.params;
    const {title,content,tags} = req.body;

    const{data,error}= await supabase.from('articles').update({title,content,tags}).eq('id',id);
    if (error) return res.status(500).json({error: error.message})

    res.status(200).json(data);
}
export const deleteArticle = async (req: Request, res: Response) => {
    const { id } = req.params;
  
    const { error } = await supabase.from('articles').delete().eq('id', id);
  
    if (error) return res.status(500).json({ error: error.message });
    res.status(204).send(); // No content
  };