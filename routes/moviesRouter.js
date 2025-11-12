const express = require('express');
const router = express.Router();

let movies = [
    {
        id: 1,
        title: 'John Wick',
        year: 2014,
        category: 'Action'
    },
    {
        id: 2,
        title: 'Deadpool',
        year: 2016,
        category: 'Action'
    },
    {
        id: 3,
        title: 'Lalaland',
        year: 2016,
        category: 'Romance'
    },
    {
        id: 4,
        title: 'Interstellar',
        year: 2014,
        category: 'Sci-fi'
    },
    {
        id: 5,
        title: 'Se7en',
        year: 1995,
        category: 'Horror'
    },
    {
        id: 6,
        title: 'Up',
        year: 2009,
        category: 'Animated'
    }
]

// Get
router.get('/', (req, res) => {
    res.json(movies);
})

// Get por id
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const movie = movies.find(m => m.id == id);

    if (!movie) {
        return res.status(404).json({ message: 'Movie Not Found' })
    }
    res.status(200).json(movie)
})

// añadir peliculas
router.post('/', (req, res) => {
    const { title, year, category } = req.body;

    const newMovie = {
        id: movies.length + 1,
        title,
        year,
        category
    }

    movies.push(newMovie);
    res.status(201).json({ message: 'Successfully Created', data: newMovie })
})

// Modificar la Pelicula con patch
router.patch('/:id', (req, res) => {
    const { id } = req.params;
    const { title, year, category } = req.body;
    const movie = movies.find(m => m.id == id);

    if (!movie) {
        return res.status(404).json({ message: 'Movie Not Found' });
    }
    movie.title = title || movie.title;
    movie.year = year || movie.year;
    movie.category = category || movie.category;
    res.json({ message: 'Successfully Updated', data: movie });
})

// eliminar por id
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const movie = movies.find(m => m.id == id);

    if (!movie) {
        return res.status(404).json({ message: 'Movie Not Found' });
    }
    movies = movies.filter(m => m.id != id);
    res.json({ message: 'Successfully Deleted', data: movies })
})

module.exports = router;
