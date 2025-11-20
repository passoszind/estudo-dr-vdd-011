"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Brain, Library, Sparkles, GraduationCap, Target, Users, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-purple-500 to-blue-600 p-2 rounded-xl">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              EstudaMais
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#recursos" className="text-sm font-medium hover:text-purple-600 transition-colors">
              Recursos
            </Link>
            <Link href="#como-funciona" className="text-sm font-medium hover:text-purple-600 transition-colors">
              Como Funciona
            </Link>
            <Link href="#sobre" className="text-sm font-medium hover:text-purple-600 transition-colors">
              Sobre
            </Link>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              Começar Agora
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 px-4 py-2 rounded-full text-sm font-medium text-purple-700 dark:text-purple-300 mb-4">
            <Sparkles className="w-4 h-4" />
            Aprendizado Personalizado com IA
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
            Aprenda do Seu Jeito,
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              No Seu Ritmo
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Uma plataforma inteligente que se adapta ao seu estilo de aprendizagem, 
            desde o ensino básico até a universidade. Descubra como estudar pode ser mais eficiente e divertido.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg px-8"
            >
              <Brain className="w-5 h-5 mr-2" />
              Fazer Quiz de Descoberta
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 border-2"
            >
              Ver Como Funciona
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">100+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Matérias</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">5000+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Conteúdos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">24/7</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">IA Disponível</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Recursos Principais
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Tudo que você precisa para transformar sua forma de estudar
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-2 hover:border-purple-300 transition-all hover:shadow-xl">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <CardTitle>Quiz de Descoberta</CardTitle>
              <CardDescription>
                Identifique seu estilo único de aprendizagem através de um questionário inteligente
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-blue-300 transition-all hover:shadow-xl">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <CardTitle>Conteúdo Personalizado</CardTitle>
              <CardDescription>
                Material adaptado ao seu perfil: visual, auditivo, prático ou teórico
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-indigo-300 transition-all hover:shadow-xl">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                <Library className="w-6 h-6 text-white" />
              </div>
              <CardTitle>Biblioteca Completa</CardTitle>
              <CardDescription>
                Acervo organizado por matérias com textos, vídeos, áudios e exercícios
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-pink-300 transition-all hover:shadow-xl">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <CardTitle>IA Inteligente</CardTitle>
              <CardDescription>
                Assistente virtual que responde dúvidas e adapta conteúdos em tempo real
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-cyan-300 transition-all hover:shadow-xl">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <CardTitle>Acompanhamento</CardTitle>
              <CardDescription>
                Monitore seu progresso e receba recomendações personalizadas
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-emerald-300 transition-all hover:shadow-xl">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <CardTitle>Para Todas as Idades</CardTitle>
              <CardDescription>
                Do ensino básico à universidade, conteúdo adaptado para cada nível
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section id="como-funciona" className="container mx-auto px-4 py-16 bg-white/50 dark:bg-gray-800/50 rounded-3xl my-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Como Funciona
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Apenas 3 passos para começar sua jornada de aprendizado personalizado
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
              1
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white">Cadastre-se</h4>
            <p className="text-gray-600 dark:text-gray-300">
              Crie sua conta e conte um pouco sobre você e seus objetivos de estudo
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
              2
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white">Faça o Quiz</h4>
            <p className="text-gray-600 dark:text-gray-300">
              Responda perguntas sobre seu estilo de aprendizagem e preferências
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
              3
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white">Comece a Aprender</h4>
            <p className="text-gray-600 dark:text-gray-300">
              Acesse conteúdos personalizados e conte com a IA para tirar suas dúvidas
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-purple-600 to-blue-600 border-0 text-white">
          <CardContent className="p-12 text-center space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold">
              Pronto para Transformar Seus Estudos?
            </h3>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Junte-se a milhares de estudantes que já descobriram uma forma melhor de aprender
            </p>
            <Button 
              size="lg" 
              className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Começar Gratuitamente
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-purple-500 to-blue-600 p-2 rounded-xl">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-gray-900 dark:text-white">EstudaMais</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © 2024 EstudaMais. Todos os direitos reservados. Em conformidade com a LGPD.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
