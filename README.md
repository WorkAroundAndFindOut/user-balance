# Backend с балансом пользователя

Нужен докер контейнер с postgres, команда которую использую я:</br>
  <b>docker run --name pgpg -p 5432:5432 -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -d postgres<b></br>
  
После этого надо запустить миграции:</br>
 <b> npm run migration:run<b></br>

