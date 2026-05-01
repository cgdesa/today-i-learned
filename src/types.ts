interface Fact {
    id : number;
    text :string;
    source: string;
    votes_interresting:number
    vonter_mindblowing: number;
    votes_false: number;
    create_at: string;
};

export interface Category {
    value: string;
    label: string;
    color: string;
};

const