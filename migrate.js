import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, deleteDoc } from "firebase/firestore";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const products = require("./src/data/products.json");

const firebaseConfig = {
    apiKey: "AIzaSyBWvf4flTMMI03cQZcqrgmoarqu6GEcuGA",
    authDomain: "e-commerce-67e82.firebaseapp.com",
    projectId: "e-commerce-67e82",
    storageBucket: "e-commerce-67e82.firebasestorage.app",
    messagingSenderId: "580072493160",
    appId: "1:580072493160:web:d9487ec629fe42145e2bdd",
    measurementId: "G-BD8Y745LYH"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const migrateData = async () => {
    console.log("Starting data migration...");

    const productsRef = collection(db, "products");

    // Optional: Clear existing data to avoid duplicates
    // const snapshot = await getDocs(productsRef);
    // snapshot.forEach(async (doc) => {
    //   await deleteDoc(doc.ref);
    // });

    for (const product of products) {
        try {
            await addDoc(productsRef, product);
            console.log(`Added product: ${product.title}`);
        } catch (e) {
            console.error(`Error adding product ${product.title}: `, e);
        }
    }

    console.log("Migration complete!");
    process.exit(0);
};

migrateData();
