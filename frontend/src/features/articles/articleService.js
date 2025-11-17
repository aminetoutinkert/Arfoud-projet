// Fichier: frontend/src/features/articles/articleService.js

import axios from 'axios';

// URL de base de l'API Articles
const API_URL = 'http://localhost:5000/api/articles'; 

// Fonction pour Créer un nouvel article
const createArticle = async (articleData, token) => {
    // La configuration inclut le token JWT dans les headers d'autorisation
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    
    // Appel POST à la route /api/articles
    const response = await axios.post(API_URL, articleData, config);

    return response.data;
};

// Fonction pour Récupérer les articles de l'utilisateur
const getArticles = async (token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    // Appel GET à la route /api/articles
    const response = await axios.get(API_URL, config);
    
    // Le contrôleur renvoie un tableau d'articles
    return response.data;
};

// Fonction pour Supprimer un article
const deleteArticle = async (articleId, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    
    // Appel DELETE à la route /api/articles/:id
    const response = await axios.delete(API_URL +'/' + articleId, config);

    // Le contrôleur renvoie un message de succès
    return response.data; 
};

// Fonction pour téléverser une image
const uploadImage = async (imageData, token) => {
    const config = {
        headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
        },
    };

    const response = await axios.post(`${API_URL}/upload`, imageData, config);

    return response.data.imageUrl; // Extrait l'URL de l'image du corps de la réponse JSON
};


// Fonction pour Mettre à jour un article
const updateArticle = async (articleData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    
    // L'ID de l'article est inclus dans articleData
    const response = await axios.put(`${API_URL}/${articleData._id}`, articleData, config);

    return response.data;
};


// On exporte toutes les fonctions du service
const articleService = {
    createArticle,
    getArticles,
    deleteArticle,
    uploadImage,
    updateArticle, // Ajout de la fonction de mise à jour
};

export default articleService;