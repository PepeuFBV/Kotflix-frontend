# Kotflix Streaming Front-End

This is the front-end of the Kotflix streaming service. It is a web application that allows users to browse movies, watch, rate and get user-based recommendations by a Machine Learning model. The front-end is built using React in conjunction with Next.js and Tailwind CSS, the api requests are managed by Axios, and the animations are made using the Framer Motion library.

> [!WARNING]
> The application DEPENDS on the [Kotflix API](https://github.com/PepeuFBV/KotFlix) to work properly, as well as the [Kotflix Recommender API](https://github.com/PepeuFBV/Movie-Recommendation-api) for the movie recommendations and rating storage for users.

## Features

-   Browse movies, watch movies and rate movies
-   Gain access to an user-based recommendation model, getting recommendations based on your ratings
-   Search for movies by title, genre, actor, or director
-   Get various movie details
-   Maintain an user account with multiple user profiles

## Installation

> [!WARNING]  
> The application DEPENDS on the [Kotflix API](https://github.com/PepeuFBV/KotFlix) to work properly, as well as the [Kotflix Recommender API](https://github.com/PepeuFBV/Movie-Recommendation-api) for the movie recommendations and rating storage for users.

The application is built using React and Next.js, so you will need to have Node.js installed on your machine. To install the application, follow these steps:

1. Clone the repository:

```bash
git clone https://github.com/PepeuFBV/Kotflix-frontend.git
```

2. Enter the project directory:

```bash
cd Kotflix-frontend
```

3. Install the dependencies:

```bash
npm install
```

4. Create a `.env.local` file in the root of the project and send me an email (pedrofigueiraboaviagem@gmail.com) to get the API key.

```bash
ENV_API_KEY={key}
```

5. Run the application on development mode:

```bash
npm run dev
```

6. Access the application on your browser at `http://localhost:3000`

## Usage

The application is very intuitive to use, you can browse movies, watch movies, rate movies, search for movies, and get recommendations. The recommendation system will automatically generate recommendations for you based on your ratings. See the [Kotflix Recommender API](https://github.com/PepeuFBV/Movie-Recommendation-api) repository for more information on how the recommendations are generated and stored.

## Contributing

If you want to contribute to the project, feel free to fork the repository and submit a pull request. You can also open an issue if you find a bug or have a feature request.

Feel free to contact me at pedrofigueiraboaviagem@gmail.com if you have any questions or suggestions.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
