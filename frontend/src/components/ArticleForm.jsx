// Fichier: frontend/src/components/ArticleForm.jsx (Refactored)

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { createArticle, uploadImage, reset } from '../features/articles/articleSlice';

function ArticleForm() {
    const dispatch = useDispatch();
    const { isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.article
    );

    const [formData, setFormData] = useState({
        nom: '',
        description: '',
        prix: '',
        quantiteStock: '',
    });
    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState('');

    const { nom, description, prix, quantiteStock } = formData;

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }

        if (isSuccess && message === "Article créé avec succès") {
            toast.success(message);
            setFormData({ nom: '', description: '', prix: '', quantiteStock: '' });
            setImageFile(null);
            setPreview('');
            // Reset the file input visually
            document.getElementById('image').value = null;
        }
        
        // Le reset est appelé après le traitement du message
        if (isError || isSuccess) {
            dispatch(reset());
        }

    }, [isSuccess, isError, message, dispatch]);

    useEffect(() => {
        if (!imageFile) {
            setPreview('');
            return;
        }
        const objectUrl = URL.createObjectURL(imageFile);
        setPreview(objectUrl);

        // Libérer la mémoire lorsque le composant est démonté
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

        if (!imageFile) {
            toast.error("Veuillez sélectionner une image pour l'article.");
            return;
        }

        let imageUrl = '';
        try {
            const imageData = new FormData();
            imageData.append('image', imageFile);
            imageUrl = await dispatch(uploadImage(imageData)).unwrap();
        } catch (error) {
            toast.error("Erreur lors de l'upload de l'image.");
            return;
        }

        const articleData = {
            nom,
            description,
            prix: parseFloat(prix || 0),
            quantiteStock: parseInt(quantiteStock || 0),
            image: imageUrl,
        };

        dispatch(createArticle(articleData));
    };

    return (
        <section className='article-form'>
            <h3 style={{ marginBottom: '15px' }}>Ajouter un Nouvel Article</h3>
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
                    <label htmlFor='image'>Image de l'article</label>
                    <input
                        type='file'
                        name='image'
                        id='image'
                        className='form-control'
                        onChange={onFileChange}
                        required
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
                        placeholder="Ex: Ordinateur Portable Gamer"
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
                        placeholder="Description détaillée de l'article..."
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
                        placeholder='Ex: 1500.00'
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
                        placeholder='Ex: 10'
                        onChange={onChange}
                        min='0'
                        required
                    />
                </div>

                {/* Bouton de Soumission */}
                <div className='form-group'>
                    <button type='submit' className='btn btn-block' disabled={isLoading}>
                        {isLoading ? 'Création en cours...' : "Créer l'Article"}
                    </button>
                </div>
            </form>
        </section>
    );
}

export default ArticleForm;
