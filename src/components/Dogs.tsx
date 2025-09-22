import styled from "styled-components";
import type Dog from "../interfaces/Dog.ts";

const AllDogsDiv=styled.div`
    display: flex;
    flex-flow: row wrap;    
    justify-content: space-evenly;
`;

const SingleDogDiv = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 30%;
    padding: 2%;
    margin: 1%;
    background-color: white;
    color: black;
    border: 3px black solid;
    font: calc(2px + 1vw) Helvetica;
    text-align: center;
`;

export default function Dogs(props: { data: Dog[] }) {
  return (
    <AllDogsDiv>
      {props.data.map((dog: Dog) => (
        <SingleDogDiv key={dog.id}>
          <h1>{dog.attributes.name}</h1>
          <p>{dog.attributes.description}</p>
          <p>
            <strong>Hypoallergenic:</strong> {dog.attributes.hypoallergenic ? "Yes" : "No"}
          </p>
          <p>
            <strong>Life Expectancy:</strong> {dog.attributes.life.min}-{dog.attributes.life.max} years
          </p>
          <p>
            <strong>Male Weight:</strong> {dog.attributes.male_weight.min}-{dog.attributes.male_weight.max} kg
          </p>
          <p>
            <strong>Female Weight:</strong> {dog.attributes.female_weight.min}-{dog.attributes.female_weight.max} kg
          </p>
        </SingleDogDiv>
      ))}
    </AllDogsDiv>
  );
}
