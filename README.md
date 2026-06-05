# Model Catalogs

This is a React-based web application to browse and explore various AI Model Catalogs. 

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

You need Node.js and npm installed on your machine.
- [Download Node.js](https://nodejs.org/)

### Installation

1. Unzip the project folder and navigate to it in your terminal:
   ```sh
   cd model-catalogs
   ```

2. Install the required dependencies (this acts like `requirements.txt` in Python, using `package.json`):
   ```sh
   npm install
   ```

### Running the App Locally

To start the development server, run:
```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### Building for Production

To build the optimized production app, run:
```sh
npm run build
```

## Structure
- `src/`: Contains the React source code and components.
- `public/`: Static assets.
- `scripts_and_data/`: Contains original generation scripts and raw model data used to build the catalog components.
