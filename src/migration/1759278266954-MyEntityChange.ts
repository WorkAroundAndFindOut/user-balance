import { MigrationInterface, QueryRunner } from "typeorm";

export class MyEntityChange1759278266954 implements MigrationInterface {
    name = 'MyEntityChange1759278266954'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "user" ("id" SERIAL NOT NULL, "balance" integer NOT NULL, CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_d680f9aa810d5bcd9e9bc23560" ON "user" ("balance") `);
        await queryRunner.query(`CREATE TABLE "balance" ("id" SERIAL NOT NULL, "balanceOld" integer NOT NULL, "balanceNew" integer NOT NULL, "userId" integer, CONSTRAINT "PK_079dddd31a81672e8143a649ca0" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "balance" ADD CONSTRAINT "FK_9297a70b26dc787156fa49de26b" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`INSRT INTO user (balance) values (0)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "balance" DROP CONSTRAINT "FK_9297a70b26dc787156fa49de26b"`);
        await queryRunner.query(`DROP TABLE "balance"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_d680f9aa810d5bcd9e9bc23560"`);
        await queryRunner.query(`DROP TABLE "user"`);
    }

}
