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

export interface IAddCardPayload {
  id: string;
  content: string;
  column: string;
}

export interface IAddCardForm {
  toDo: string;
  columnId: string;
}

export interface IAddColumnPayload {
  column: string;
  color: string;
}
