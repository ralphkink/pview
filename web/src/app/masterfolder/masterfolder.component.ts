import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MasterfolderService, Masterfolder } from '../services/masterfolder.service';

@Component({
  selector: 'app-masterfolder',
  templateUrl: './masterfolder.component.html',
  styleUrls: ['./masterfolder.component.css']
})
export class MasterfolderComponent implements OnInit {
  masterfolders: Masterfolder[] = [];
  newMasterfolder: Masterfolder = { path: '', name: '' };
  editingId: number | null = null;
  editingData: Masterfolder = { path: '', name: '' };
  loading = false;
  error: string | null = null;
  successMessage: string | null = null;

  constructor(
    private service: MasterfolderService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadMasterfolders();
  }

  loadMasterfolders() {
    this.loading = true;
    this.error = null;
    this.service.getAll().subscribe({
      next: (data) => {
        this.masterfolders = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load master folders';
        this.loading = false;
        console.error(err);
      }
    });
  }

  startEdit(masterfolder: Masterfolder) {
    if (masterfolder.id) {
      this.editingId = masterfolder.id;
      this.editingData = { ...masterfolder };
    }
  }

  cancelEdit() {
    this.editingId = null;
    this.editingData = { path: '', name: '' };
  }

  saveEdit() {
    if (!this.editingId) return;
    
    if (!this.editingData.path || !this.editingData.name) {
      this.error = 'Path and name are required';
      return;
    }

    this.loading = true;
    this.error = null;
    this.service.update(this.editingId, this.editingData).subscribe({
      next: () => {
        this.successMessage = 'Master folder updated successfully';
        this.editingId = null;
        this.editingData = { path: '', name: '' };
        this.loadMasterfolders();
        setTimeout(() => this.successMessage = null, 3000);
      },
      error: (err) => {
        this.error = 'Failed to update master folder';
        this.loading = false;
        console.error(err);
      }
    });
  }

  addMasterfolder() {
    if (!this.newMasterfolder.path || !this.newMasterfolder.name) {
      this.error = 'Path and name are required';
      return;
    }

    this.loading = true;
    this.error = null;
    this.service.create(this.newMasterfolder).subscribe({
      next: () => {
        this.successMessage = 'Master folder added successfully';
        this.newMasterfolder = { path: '', name: '' };
        this.loadMasterfolders();
        setTimeout(() => this.successMessage = null, 3000);
      },
      error: (err) => {
        if (err.status === 500 && err.error.error.includes('UNIQUE constraint failed')) {
          this.error = 'This path already exists';
        } else {
          this.error = 'Failed to add master folder';
        }
        this.loading = false;
        console.error(err);
      }
    });
  }

  deleteMasterfolder(id: number | undefined) {
    if (!id) return;
    
    if (!confirm('Are you sure you want to delete this master folder?')) {
      return;
    }

    this.loading = true;
    this.error = null;
    this.service.delete(id).subscribe({
      next: () => {
        this.successMessage = 'Master folder deleted successfully';
        this.loadMasterfolders();
        setTimeout(() => this.successMessage = null, 3000);
      },
      error: (err) => {
        this.error = 'Failed to delete master folder';
        this.loading = false;
        console.error(err);
      }
    });
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
