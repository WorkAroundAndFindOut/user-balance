import {DataSource,DataSourceOptions} from "typeorm";


export const config : DataSourceOptions = {
    migrationsTableName: 'migrations',
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'postgres',
    logging: false,
    synchronize: true,
    name: 'default',
    entities: ['src/**/**.entity{.ts,.js}'],
    migrations: ['src/migrations/*.ts'],
}

const dataSource = new DataSource(config);
dataSource.initialize()

export default dataSource;
