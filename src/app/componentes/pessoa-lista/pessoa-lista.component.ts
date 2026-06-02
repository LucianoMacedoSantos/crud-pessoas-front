import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PessoaService } from '../../service/pessoa.service';

@Component({
  selector: 'app-pessoa-lista',
  standalone: true,
  imports: [CommonModule], // Libera o uso de loops (*ngFor) no HTML
  templateUrl: './pessoa-lista.component.html', // Nome corrigido aqui
  styleUrl: './pessoa-lista.component.css'       // Nome corrigido aqui
})
export class PessoaListaComponent implements OnInit {
  
  // Array que guardará as pessoas vindas do Java
  pessoas: any[] = [];

  // Injetamos o nosso Service no construtor
  constructor(private pessoaService: PessoaService) {}

  // Roda automaticamente assim que a tela carrega
  ngOnInit(): void {
    this.carregarPessoas();
  }

  // Aciona o service e joga o resultado no array 'pessoas'
  carregarPessoas(): void {
    this.pessoaService.listarTodas().subscribe({
      next: (dados) => {
        this.pessoas = dados;
      },
      error: (erro) => {
        console.error('Erro ao buscar pessoas do Java:', erro);
      }
    });
  }
}