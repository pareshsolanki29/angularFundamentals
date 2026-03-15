import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <h1>If you are reading this...</h1>
    <p>Things have worked out well! 🎉</p>
  `,
  styles: ``,
})
export class AppComponent implements OnInit {

  squares: any[] = [];
  isXActive: boolean = true;
  winner: string = "";
  constructor() { }
  ngOnInit(): void {
    this.newGame()
  }
  newGame() {
    this.squares = Array(9).fill(null);
    this.isXActive = true
    this.winner = ""
  }

  get player() {
    return this.isXActive ? "X" : "O"
  }

  makeMove(indx: number) {
    if (!this.squares[indx]) {
      this.squares.splice(indx, 1, this.player)
    }
  }

  calculateWinner() {
    const line = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ]
    for (let i = 0; i < line.length; i++) {
      const [a, b, c] = line[i];
      if (this.squares[a] && this.squares[a] == this.squares[b] && this.squares[a] == this.squares[c]) {
        return this.squares[a]
      }
      else return null;
    }
  }
}
