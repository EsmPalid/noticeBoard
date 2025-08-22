import { MongoClient, MongoServerError, ObjectId } from "mongodb";

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

const dbName = "newDB";

const main = async () => {
    await client.connect();

    const session = client.startSession();
    const collection = client.db(dbName).collection("newCollection");

    try {
        session.startTransaction();

        await collection.insertOne(
            {
                title: "transaction testing",
                number: 54321,
            },
            { session }
        );

        await session.commitTransaction();
    } catch (err) {
        if (err instanceof MongoServerError) {
            console.log(err);
        }
        // throw err;
    } finally {
        await session.endSession();
        await client.close();
    }
};

main();
