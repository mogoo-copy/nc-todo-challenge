export interface ICard {
  id: string;
  content: string;
}

export interface IColumn {
  title: string;
  color: string;
  item: ICard[];
}

export interface IBoardState {
  [key: string]: IColumn;
}
