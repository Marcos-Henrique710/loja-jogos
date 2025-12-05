import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { GameService } from '../services/game.service';
import { Game } from '../models/game';

@Component({
  selector: 'app-game-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data.isEdit ? 'Editar' : 'Novo' }} Jogo</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="form">
        <mat-form-field class="full-width">
          <mat-label>Titulo</mat-label>
          <input matInput formControlName="title" required>
        </mat-form-field>
        <mat-form-field class="full-width">
          <mat-label>Descricao</mat-label>
          <textarea matInput formControlName="description" rows="3" required></textarea>
        </mat-form-field>
        <mat-form-field class="full-width">
          <mat-label>Preco (R$)</mat-label>
          <input matInput type="number" formControlName="price" step="0.01" required>
        </mat-form-field>
        <mat-form-field class="full-width">
          <mat-label>Categoria</mat-label>
          <input matInput formControlName="category" required>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancelar</button>
      <button mat-raised-button color="primary" [disabled]="!form.valid" (click)="save()">Salvar</button>
    </mat-dialog-actions>
  `,
  styles: [`.form { display: flex; flex-direction: column; gap: 16px; } .full-width { width: 100%; }`]
})
export class GameFormDialogComponent implements OnInit {
  form: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    public dialogRef: MatDialogRef<GameFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { game?: Game; isEdit: boolean },
    private readonly gameService: GameService,
    private readonly snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      category: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.data.game) {
      this.form.patchValue(this.data.game);
    }
  }

  save(): void {
    if (this.form.valid) {
      const game: Game = this.form.value;
      const action = this.data.isEdit && this.data.game?.id
        ? this.gameService.updateGame(this.data.game.id, game)
        : this.gameService.createGame(game);

      action.subscribe({
        next: () => {
          this.dialogRef.close(true);
          this.snackBar.open(this.data.isEdit ? 'Atualizado!' : 'Criado!', 'OK', { duration: 2000 });
        },
        error: () => this.snackBar.open('Erro ao salvar!', 'OK', { duration: 2000 })
      });
    }
  }
}
