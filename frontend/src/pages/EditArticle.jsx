// Fichier: frontend/src/pages/EditArticle.jsx (With Image Upload)

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { updateArticle, getArticles, uploadImage, reset } from '../features/articles/articleSlice';

function EditArticle() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { id } = useParams();

    const { articles, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.articles
    );

    const [formData, setFormData] = useState({
        nom: '',
        description: '',
        prix: '',
        quantiteStock: '',
        image: '', // Pour stocker l'URL de l'image existante
    });
    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState('');


    const { nom, description, prix, quantiteStock } = formData;

    const { client } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isSuccess && message) {
            toast.success(message);
            navigate('/dashboard');
        }
        
        if (isSuccess || isError) {
            dispatch(reset());
        }
    }, [isError, isSuccess, message, navigate, dispatch]);


    useEffect(() => {
        if (!client) {
            navigate('/login');
            return;
        }

        if (articles.length === 0) {
            dispatch(getArticles());
        }

        const articleToEdit = articles.find((article) => article._id === id);

        if (articleToEdit) {
            setFormData({
                nom: articleToEdit.nom || '',
                description: articleToEdit.description || '',
                prix: articleToEdit.prix.toString(),
                quantiteStock: articleToEdit.quantiteStock.toString(),
                image: articleToEdit.image || '',
            });
            if (articleToEdit.image) {
                setPreview(`http://localhost:5000${articleToEdit.image}`);
            }
        }

    }, [client, navigate, dispatch, id, articles]);

    useEffect(() => {
        if (!imageFile) {
            return;
        }
        const objectUrl = URL.createObjectURL(imageFile);
        setPreview(objectUrl);

        // free memory when ever this component is unmounted
        return () => URL.revokeObjectURL(objectUrl);
    }, [imageFile]);


    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onFileChange = (e) => {
        setImageFile(e.target.files[0]);
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        let finalImageUrl = formData.image;

        if (imageFile) {
            try {
                const imageData = new FormData();
                imageData.append('image', imageFile);
                const uploadResult = await dispatch(uploadImage(imageData)).unwrap();
                finalImageUrl = uploadResult;
            } catch (error) {
                toast.error("Erreur lors de l'upload de l'image.");
                return;
            }
        }

        const updatedArticleData = {
            _id: id,
            nom,
            description,
            prix: parseFloat(prix || 0),
            quantiteStock: parseInt(quantiteStock || 0),
            image: finalImageUrl,
        };

        dispatch(updateArticle(updatedArticleData));
    };

    if (isLoading && articles.length === 0) {
        return <h1>Chargement des données de l'article...</h1>;
    }

    return (
        <section className='container'>
            <header className='heading'>
                <h1>Modification de l'Article</h1>
                <p>Mettez à jour les informations de: **{nom}**</p>
            </header>

            <section className='article-form'>
                <form onSubmit={onSubmit}>
                    
                    {/* Image Preview */}
                    {preview && (
                        <div className='form-group'>
                            <label>Aperçu de l'image</label>
                            <img src={preview} alt="Aperçu" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                        </div>
                    )}

                    {/* Champ Image */}
                    <div className='form-group'>
                        <label htmlFor='image'>Changer l'image</label>
                        <input
                            type='file'
                            name='image'
                            id='image'
                            className='form-control'
                            onChange={onFileChange}
                        />
                    </div>

                    {/* Champ NOM */}
                    <div className='form-group'>
                        <label htmlFor='nom'>Nom de l'article</label>
                        <input
                            type='text'
                            name='nom'
                            id='nom'
                            className='form-control'
                            value={nom}
                            onChange={onChange}
                            required
                        />
                    </div>

                    {/* Champ Description */}
                    <div className='form-group'>
                        <label htmlFor='description'>Description</label>
                        <textarea
                            name='description'
                            id='description'
                            className='form-control'
                            value={description}
                            onChange={onChange}
                            required
                        ></textarea>
                    </div>
                    
                    {/* Champ Prix */}
                    <div className='form-group'>
                        <label htmlFor='prix'>Prix (en devise locale)</label>
                        <input
                            type='number'
                            name='prix'
                            id='prix'
                            className='form-control'
                            value={prix}
                            onChange={onChange}
                            min='0'
                            step='0.01'
                            required
                        />
                    </div>

                    {/* Champ QUANTITÉ EN STOCK */}
                    <div className='form-group'>
                        <label htmlFor='quantiteStock'>Quantité en stock</label>
                        <input
                            type='number'
                            name='quantiteStock'
                            id='quantiteStock'
                            className='form-control'
                            value={quantiteStock}
                            onChange={onChange}
                            min='0'
                            required
                        />
                    </div>
                    
                    {/* Bouton de Soumission */}
                    <div className='form-group'>
                        <button type='submit' className='btn btn-block' disabled={isLoading}>
                            {isLoading ? 'Mise à jour en cours...' : "Mettre à jour l'Article"}
                        </button>
                    </div>
                </form>
            </section>
        </section>
    );
}

export default EditArticle;