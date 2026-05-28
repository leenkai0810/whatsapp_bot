## Run Evolution api 

Install the dependencies
```bash
npm install
```

Use the docker to run the evolution api:
```bash
docker compose up -d
```
## Check docker instance are running or not

```bash
docker ps
```

Down the docker service:
```bash
docker compose down -v
```

Check Evolution api running:
```bash
http://localhost:8080/

# Evolution Dashboard manager
http://localhost:8080/manager/?utm_source=chatgpt.com

#OR
http://localhost:8080/manager/
```

Run the Insurance Backend
```bash
cd insurance-backend
npm install

node server.js
```

For the local testing install docker and compose the evolution api and check the api is running or not. if running then create instance using the env file. 
`insuracnebot` where in webhook add the webhook url to running the ngrok.

run ngrok in local to serve the local api as a server. 
```bash
ngrok https 3000
```

Use the url add in the instance webhook and on message upsert then save.

Now use another number and send the messsage on your number you will get the result that's it.
