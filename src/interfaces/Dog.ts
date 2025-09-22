export default interface Dog {
    id: number;
    type: string;
    attributes: {
        name: string;
        description: string;
        hypoallergenic: boolean;
        life: {
            min: number;
            max: number;
        };
        male_weight: {
            min: number;
            max: number;
        };
        female_weight: {
            min: number;
            max: number;
        };
    };
}