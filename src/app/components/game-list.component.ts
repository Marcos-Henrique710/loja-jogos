import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { HttpParams } from '@angular/common/http';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { GameService } from '../services/game.service';
import { Game } from '../models/game';
import { ConfirmDialogComponent } from './confirm-dialog.component';
import { GameFormDialogComponent } from './game-form-dialog.component';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatDialogModule, MatSnackBarModule],
  template: \`
    <div class="container">
      <h1>Loja de Jogos - Angular 21</h1>
      <div class="controls">
        <mat-form-field class="search-field">
          <mat-label>Buscar</mat-label>
          <input matInput [formControl]="searchControl" placeholder="Nome ou categoria...">
        </mat-form-field>
        <button mat-raised-button color="primary" (click)="openDialog()">
          <mat-icon>add</mat-icon> Novo Jogo
        </button>
      </div>
      <table mat-table [dataSource]="dataSource" matSort class="games-table">
        <ng-container matColumnDef="title">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Titulo</th>
          <td mat-cell *matCellDef="let game">{{game.title}}</td>
        </ng-container>
        <ng-container matColumnDef="price">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Preco</th>
          <td mat-cell *matCellDef="let game">R$ {{game.price | number:'1.2-2'}}</td>
        </ng-container>
        <ng-container matColumnDef="category">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Categoria</th>
          <td mat-cell *matCellDef="let game">{{game.category}}</td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Acoes</th>
          <td mat-cell *matCellDef="let game">
            <button mat-icon-button (click)="edit(game)" title="Editar">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-icon-button color="warn" (click)="delete(game.id!)" title="Deletar">
              <mat-icon>delete</mat-icon>
            </button>
          </td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="columns"></tr>
        <tr mat-row *matRowDef="let row; columns: columns;"></tr>
      </table>
      <mat-paginator [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons></mat-paginator>
    </div>
  \`,
  styles: [\`
    .container { padding: 24px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; }
    h1 { color: white; margin-bottom: 24px; }
    .controls { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
    .search-field { flex: 1; min-width: 250px; background: white; border-radius: 4px; }
    .games-table { width: 100%; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    button { margin: 0 4px; }
  \`]
})
export class GameListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  readonly columns = ['title', 'price', 'category', 'actions'];
  readonly dataSource = new MatTableDataSource<Game>();
  readonly searchControl = new FormControl('');

  constructor(
    private readonly gameService: GameService,
    private readonly dialog: MatDialog,
    private readonly snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.load();
    this.setupSearch();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  private setupSearch(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(q => this.gameService.searchGames(q || ''))
    ).subscribe(games => {
      this.dataSource.data = games;
    });
  }

  private load(): void {
    this.gameService.getGames().subscribe({
      next: (games) => {
        this.dataSource.data = games;
      },
      error: () => this.snackBar.open('Erro ao carregar jogos!', 'OK', { duration: 2000 })
    });
  }

  openDialog(game?: Game): void {
    this.dialog.open(GameFormDialogComponent, {
      width: '500px',
      data: { game, isEdit: !!game }
    }).afterClosed().subscribe(result => {
      if (result) this.load();
    });
  }

  edit(game: Game): void {
    this.openDialog(game);
  }

  delete(id: number): void {
    this.dialog.open(ConfirmDialogComponent, { width: '400px' }).afterClosed().subscribe(result => {
      if (result) {
        this.gameService.deleteGame(id).subscribe({
          next: () => {
            this.snackBar.open('Jogo deletado!', 'OK', { duration: 2000 });
            this.load();
          },
          error: () => this.snackBar.open('Erro ao deletar!', 'OK', { duration: 2000 })
        });
      }
    });
  }
}
