import Dogs from "./components/Dogs.tsx";
import styled from "styled-components";
import { useEffect, useState } from "react";
import type Dog from "./interfaces/Dog.ts";

const ParentDiv=styled.div`
    display: flex;
    justify-content: center; /* Centers horizontally */
    align-items: center;    /* Centers vertically */
`;

export default function App() {
    // State to store dog data
    const [data, setData] = useState<Dog[]>([]);

    // Fetch data on mount
    useEffect(() => {
        async function fetchData(): Promise<void> {
            try {
                const rawData = await fetch("https://dogapi.dog/api/v2/breeds");
                // The API returns { data: [...] }
                const { data }: { data: Dog[] } = await rawData.json();
                setData(data);
                console.log("Data fetched successfully");
            } catch (e) {
                console.log("There was the error: " + e);
            }
        }
        fetchData();
    }, []); // Only run once on mount

    return (
        <ParentDiv>
            <Dogs data={data} />
        </ParentDiv>
    );
}