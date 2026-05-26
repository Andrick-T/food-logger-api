1. Difference between dependency and devDependency

A dependency is needed for the application to run in production. In this project, express is a dependency because the server cannot run without it.

A devDependency is only needed during development. In this project, nodemon is a devDependency because it helps restart the server automatically while coding, but it is not required in production. dotenv is also required here as requested in devDependencies.

2. Why .env.example and .env?

The .env file contains real configuration values such as the port, environment, app name, log file name, and possibly secrets in real projects. It must never be committed.

The .env.example file shows other developers which environment variables are required, but without exposing sensitive values. It can safely be committed to GitHub.

3. Why is node_modules never committed?

node_modules is not committed because it is very large and can be regenerated anytime using:

    npm install

The package.json and package-lock.json files already describe which packages the project needs. After cloning the project, npm install downloads everything again.
