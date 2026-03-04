import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { 
  ChevronLeft, 
  ChevronRight, 
  Target, 
  TrendingUp, 
  Users, 
  Briefcase, 
  DollarSign, 
  BarChart, 
  CreditCard, 
  PhoneCall, 
  Globe,
  CheckCircle2,
  Download,
  Loader2
} from 'lucide-react';

const LOGO_URL = "https://i.ibb.co/gZcFGqVt/Brand-03.png";

const Slide1 = () => (
  <div className="flex flex-col items-center justify-center h-full text-center space-y-8 px-8">
    <img src={LOGO_URL} alt="Even Med Logo" className="h-32 object-contain mb-8" />
    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight">
      PROPOSTA DE PARCERIA ESTRATÉGICA
    </h1>
    <h2 className="text-3xl md:text-5xl font-semibold text-[#5992db]">
      EVEN MED – MEDGROWTH
    </h2>
    <div className="w-24 h-1 bg-[#5992db] rounded-full my-4"></div>
    <p className="text-xl md:text-2xl text-gray-600 font-medium uppercase tracking-widest">
      Programa Oficial de Indicação
    </p>
  </div>
);

const Slide2 = () => (
  <div className="flex flex-col h-full justify-center px-8 md:px-20 max-w-6xl mx-auto w-full">
    <div className="flex items-center space-x-4 mb-12">
      <div className="p-4 bg-[#5992db]/10 rounded-2xl">
        <Target className="w-10 h-10 text-[#5992db]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">1. OBJETIVO DA PARCERIA</h2>
    </div>
    
    <p className="text-xl md:text-2xl text-gray-700 mb-12 leading-relaxed">
      Formalizar parceria estratégica para indicação de médicos qualificados ao programa <strong className="text-[#5992db]">MedGrowth – Sistema de Previsibilidade para Médicos</strong>, da Even Med.
    </p>

    <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
      <h3 className="text-2xl font-semibold text-gray-900 mb-6">Objetivos Principais:</h3>
      <ul className="space-y-6">
        {[
          "Crescimento estruturado para médicos",
          "Receita recorrente previsível para o parceiro",
          "Consolidação de autoridade no nicho médico"
        ].map((item, i) => (
          <li key={i} className="flex items-center space-x-4 text-xl text-gray-700">
            <CheckCircle2 className="w-8 h-8 text-[#5992db] flex-shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Slide3 = () => (
  <div className="flex flex-col h-full justify-center px-8 md:px-20 max-w-6xl mx-auto w-full">
    <div className="flex items-center space-x-4 mb-10">
      <div className="p-4 bg-[#5992db]/10 rounded-2xl">
        <TrendingUp className="w-10 h-10 text-[#5992db]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">2. POSICIONAMENTO DA EVEN MED</h2>
    </div>
    
    <p className="text-xl text-gray-700 mb-8">
      A Even Med implementa o <strong className="text-[#5992db]">MedGrowth</strong>, sistema estruturado de previsibilidade baseado em:
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
      {[
        "Tráfego pago estratégico",
        "Oferta médica estruturada",
        "CRM organizado",
        "Script de conversão",
        "Treinamento da secretária (inside sales)",
        "Monitoramento de ROI"
      ].map((item, i) => (
        <div key={i} className="flex items-center space-x-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-[#5992db] text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
            {i + 1}
          </div>
          <span className="text-lg font-medium text-gray-800">{item}</span>
        </div>
      ))}
    </div>

    <div className="bg-gradient-to-r from-[#5992db] to-blue-600 rounded-2xl p-6 text-white text-center shadow-lg">
      <p className="text-lg uppercase tracking-wider opacity-90 mb-2">Meta operacional mínima</p>
      <p className="text-3xl font-bold">ROI 2x sobre investimento em tráfego</p>
    </div>
  </div>
);

const Slide4 = () => (
  <div className="flex flex-col h-full justify-center px-8 md:px-20 max-w-6xl mx-auto w-full">
    <div className="flex items-center space-x-4 mb-12">
      <div className="p-4 bg-[#5992db]/10 rounded-2xl">
        <Users className="w-10 h-10 text-[#5992db]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">3. PERFIL DO MÉDICO ELEGÍVEL</h2>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        { title: "Faturamento", desc: "Acima de R$ 50.000/mês" },
        { title: "Atendimento", desc: "Particular" },
        { title: "Equipe", desc: "Secretária ativa" },
        { title: "Investimento", desc: "Média em tráfego: R$ 5.000/mês" }
      ].map((item, i) => (
        <div key={i} className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 flex flex-col justify-center">
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">{item.title}</p>
          <p className="text-2xl font-bold text-[#5992db]">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

const Slide5 = () => (
  <div className="flex flex-col h-full justify-center px-8 md:px-20 max-w-7xl mx-auto w-full">
    <div className="flex items-center space-x-4 mb-8">
      <div className="p-4 bg-[#5992db]/10 rounded-2xl">
        <Briefcase className="w-10 h-10 text-[#5992db]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">4. PLANOS COMERCIAIS (PARCERIA)</h2>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Silver */}
      <div className="bg-white rounded-3xl p-8 shadow-lg border-t-8 border-gray-300 flex flex-col">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Plano Silver Partner</h3>
        <p className="text-3xl font-extrabold text-[#5992db] mb-6">R$ 2.000<span className="text-lg text-gray-500 font-normal">/mês</span></p>
        <div className="flex-grow">
          <p className="font-semibold text-gray-700 mb-4">Inclui:</p>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span>Gestão de tráfego</span></li>
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span>Edição de criativos</span></li>
          </ul>
        </div>
        <div className="bg-gray-50 p-4 rounded-xl text-center">
          <p className="text-sm text-gray-500 uppercase">Contrato mínimo</p>
          <p className="font-bold text-gray-900">6 meses</p>
        </div>
      </div>

      {/* Gold */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-yellow-400 flex flex-col relative transform lg:-translate-y-4">
        <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-2xl uppercase tracking-wider">Recomendado</div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Plano Gold Partner</h3>
        <p className="text-3xl font-extrabold text-[#5992db] mb-6">R$ 3.000<span className="text-lg text-gray-500 font-normal">/mês</span></p>
        <div className="flex-grow">
          <p className="font-semibold text-gray-700 mb-4">Inclui:</p>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span>Tudo do Silver</span></li>
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span>Até 3 Landing Pages/trimestre</span></li>
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span>Estruturação de CRM</span></li>
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span>Acompanhamento comercial</span></li>
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span>Treinamento da secretária</span></li>
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span>Monitoramento de ROI</span></li>
          </ul>
        </div>
        <div className="bg-gray-50 p-4 rounded-xl text-center">
          <p className="text-sm text-gray-500 uppercase">Contrato mínimo</p>
          <p className="font-bold text-gray-900">6 meses</p>
        </div>
      </div>

      {/* Setup */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 shadow-lg text-white flex flex-col">
        <h3 className="text-2xl font-bold mb-2">Taxa de Setup</h3>
        <p className="text-3xl font-extrabold text-[#5992db] mb-6">R$ 3.500</p>
        <div className="flex-grow">
          <p className="font-semibold text-gray-300 mb-4">Inclui:</p>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span className="text-gray-200">Planejamento estratégico</span></li>
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span className="text-gray-200">Estruturação digital</span></li>
            <li className="flex items-start space-x-3"><CheckCircle2 className="w-5 h-5 text-[#5992db] mt-0.5 flex-shrink-0"/><span className="text-gray-200">Implementação inicial do MedGrowth</span></li>
          </ul>
        </div>
        <div className="bg-white/10 p-4 rounded-xl text-center">
          <p className="font-bold text-white">Pagamento único</p>
        </div>
      </div>
    </div>
  </div>
);

const Slide6 = () => (
  <div className="flex flex-col h-full justify-center px-8 md:px-20 max-w-6xl mx-auto w-full">
    <div className="flex items-center space-x-4 mb-12">
      <div className="p-4 bg-[#5992db]/10 rounded-2xl">
        <DollarSign className="w-10 h-10 text-[#5992db]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">5. MODELO DE REMUNERAÇÃO DO PARCEIRO</h2>
    </div>
    
    <div className="flex flex-col md:flex-row gap-8 mb-12">
      <div className="flex-1 bg-white p-8 rounded-3xl shadow-md border border-[#5992db]/20 text-center">
        <p className="text-5xl font-black text-[#5992db] mb-4">20%</p>
        <p className="text-xl font-medium text-gray-700">do primeiro mês</p>
      </div>
      <div className="flex-1 bg-white p-8 rounded-3xl shadow-md border border-[#5992db]/20 text-center">
        <p className="text-5xl font-black text-[#5992db] mb-4">10%</p>
        <p className="text-xl font-medium text-gray-700">recorrente sobre o valor do contrato</p>
        <p className="text-sm text-gray-500 mt-2">(enquanto o cliente estiver ativo)</p>
      </div>
    </div>

    <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Comissão por cliente</h3>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
        <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center justify-between">
          Silver <span className="text-[#5992db]">(R$ 2.000)</span>
        </h4>
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
            <span className="text-gray-600">1º Mês</span>
            <span className="font-bold text-lg text-gray-900">R$ 400</span>
          </div>
          <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
            <span className="text-gray-600">Recorrente</span>
            <span className="font-bold text-lg text-[#5992db]">R$ 200/mês</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-2xl border border-yellow-200">
        <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center justify-between">
          Gold <span className="text-[#5992db]">(R$ 3.000)</span>
        </h4>
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
            <span className="text-gray-600">1º Mês</span>
            <span className="font-bold text-lg text-gray-900">R$ 600</span>
          </div>
          <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
            <span className="text-gray-600">Recorrente</span>
            <span className="font-bold text-lg text-[#5992db]">R$ 300/mês</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide7 = () => (
  <div className="flex flex-col h-full justify-center px-8 md:px-20 max-w-6xl mx-auto w-full">
    <div className="flex items-center space-x-4 mb-8">
      <div className="p-4 bg-[#5992db]/10 rounded-2xl">
        <BarChart className="w-10 h-10 text-[#5992db]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">6. ESTIMATIVA DE GANHO RECORRENTE</h2>
    </div>
    
    <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 p-6 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900">Cenário Conservador</h3>
        <p className="text-gray-600">Ticket médio plano Silver/Gold - R$ 2.500</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-4 text-sm font-semibold text-gray-600 border-b">Clientes Ativos</th>
              <th className="p-4 text-sm font-semibold text-gray-600 border-b text-center">Receita Mensal</th>
              <th className="p-4 text-sm font-semibold text-gray-600 border-b text-center">Receita primeiro fechamento</th>
              <th className="p-4 text-sm font-semibold text-gray-600 border-b text-right">Receita anual</th>
            </tr>
          </thead>
          <tbody>
            {[
              { c: "50 clientes", m: "R$ 12.500", f: "R$ 25.000", a: "R$ 175.000" },
              { c: "100 clientes", m: "R$ 25.000", f: "R$ 50.000", a: "R$ 350.000" },
              { c: "200 clientes", m: "R$ 50.000", f: "R$ 100.000", a: "R$ 700.000" },
              { c: "400 clientes *", m: "R$ 100.000", f: "R$ 200.000", a: "R$ 1.400.000" },
            ].map((row, i) => (
              <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4 text-gray-800 font-bold">{row.c}</td>
                <td className="p-4 text-center font-bold text-[#5992db]">{row.m}</td>
                <td className="p-4 text-center font-medium text-gray-700">{row.f}</td>
                <td className="p-4 text-right font-bold text-[#5992db] text-lg">{row.a}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-500 italic">
          * Número de cliente da concorrência que não tem canal de aquisição, apenas indicação
        </p>
      </div>
    </div>
  </div>
);

const Slide8 = () => (
  <div className="flex flex-col h-full justify-center px-8 md:px-20 max-w-6xl mx-auto w-full">
    <div className="flex items-center space-x-4 mb-12">
      <div className="p-4 bg-[#5992db]/10 rounded-2xl">
        <CreditCard className="w-10 h-10 text-[#5992db]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">7. PAGAMENTO DAS COMISSÕES</h2>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        { title: "Compensação", desc: "Comissão paga após compensação do pagamento do cliente" },
        { title: "Prazo", desc: "Repasse até o 5º dia útil" },
        { title: "Transparência", desc: "Relatório de clientes ativos compartilhado mensalmente" },
        { title: "Segurança", desc: "Formalização via contrato" }
      ].map((item, i) => (
        <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
          <div className="w-12 h-12 bg-[#5992db]/10 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-6 h-6 text-[#5992db]" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
          <p className="text-lg text-gray-600">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

const Slide9 = () => (
  <div className="flex flex-col h-full justify-center px-8 md:px-20 max-w-6xl mx-auto w-full">
    <div className="flex items-center space-x-4 mb-12">
      <div className="p-4 bg-[#5992db]/10 rounded-2xl">
        <PhoneCall className="w-10 h-10 text-[#5992db]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">8. MODELO DE VENDAS</h2>
    </div>
    
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-8 top-0 bottom-0 w-1 bg-[#5992db]/20 rounded-full hidden md:block"></div>
      
      <div className="space-y-8">
        {[
          "Call consultiva diagnóstica conduzida pela Even Med",
          "Diagnóstico financeiro",
          "Apresentação do MedGrowth",
          "Fechamento direto com o médico"
        ].map((item, i) => (
          <div key={i} className="flex items-center space-x-6 relative">
            <div className="w-16 h-16 bg-white border-4 border-[#5992db] rounded-full flex items-center justify-center font-bold text-xl text-[#5992db] shadow-md z-10 flex-shrink-0">
              {i + 1}
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-grow">
              <p className="text-xl font-medium text-gray-800">{item}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-12 bg-red-50 border border-red-100 rounded-2xl p-6 text-center">
      <p className="text-xl font-bold text-red-800">
        O parceiro não assume responsabilidade operacional.
      </p>
    </div>
  </div>
);

const Slide10 = () => (
  <div className="flex flex-col h-full justify-center px-8 md:px-20 text-center items-center max-w-6xl mx-auto w-full">
    <div className="p-6 bg-[#5992db]/10 rounded-full mb-8">
      <Globe className="w-16 h-16 text-[#5992db]" />
    </div>
    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">9. VISÃO DE LONGO PRAZO</h2>
    
    <p className="text-2xl md:text-3xl text-gray-700 mb-12 max-w-4xl leading-relaxed">
      Construção de um ecossistema estratégico para médicos, ampliando soluções além da aquisição de pacientes.
    </p>

    <div className="bg-gradient-to-r from-[#5992db] to-blue-600 rounded-3xl p-10 text-white shadow-2xl max-w-4xl w-full">
      <h3 className="text-xl uppercase tracking-widest mb-4 opacity-90 font-semibold">Objetivo Principal</h3>
      <p className="text-3xl md:text-4xl font-bold leading-tight">
        Escalar autoridade nacional no nicho médico com modelo previsível e recorrente.
      </p>
    </div>
    
    <img src={LOGO_URL} alt="Even Med Logo" className="h-16 object-contain mt-16 opacity-80" />
  </div>
);

const slides = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9, Slide10];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? prev : prev - 1));
  }, []);

  const generatePDF = async () => {
    setIsGeneratingPDF(true);
    try {
      // Small delay to ensure all slides in the hidden container are rendered
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const pdf = new jsPDF('l', 'px', [1280, 720]);
      const elements = document.querySelectorAll('.pdf-slide');
      
      for (let i = 0; i < elements.length; i++) {
        const canvas = await html2canvas(elements[i] as HTMLElement, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#f9fafb',
          onclone: (clonedDoc) => {
            // Ensure any oklch colors are replaced or handled if they persist
            const style = clonedDoc.createElement('style');
            style.innerHTML = `
              * { 
                color-scheme: light !important;
              }
            `;
            clonedDoc.head.appendChild(style);
          }
        });
        
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        if (i > 0) pdf.addPage([1280, 720], 'l');
        pdf.addImage(imgData, 'JPEG', 0, 0, 1280, 720);
      }
      
      pdf.save('Apresentacao_Even_Med_MedGrowth.pdf');
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Ocorreu um erro ao gerar o PDF. Verifique o console para mais detalhes.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="h-screen w-full bg-gray-50 flex flex-col overflow-hidden font-sans">
      {/* Progress Bar */}
      <div className="h-1 w-full bg-gray-200">
        <div 
          className="h-full bg-[#5992db] transition-all duration-300 ease-out"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-grow relative overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center py-8"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="h-20 bg-white border-t border-gray-200 flex items-center justify-between px-8 shadow-sm z-50 flex-shrink-0">
        <div className="flex items-center space-x-4">
          <img src={LOGO_URL} alt="Logo" className="h-8 object-contain" />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-900 hidden md:inline-block">
              Even Med
            </span>
            <span className="text-xs font-medium text-gray-500 hidden md:inline-block">
              MedGrowth - Programa de Indicação
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 md:space-x-8">
          <button
            onClick={generatePDF}
            disabled={isGeneratingPDF}
            className="flex items-center space-x-2 bg-[#5992db] hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold"
          >
            {isGeneratingPDF ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="hidden sm:inline">Gerando...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Baixar PDF</span>
              </>
            )}
          </button>

          <div className="flex items-center space-x-4">
            <span className="text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
              {currentSlide + 1} / {slides.length}
            </span>
            <div className="flex space-x-1">
              <button 
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <button 
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden container for PDF export */}
      <div className="fixed -left-[9999px] top-0 pointer-events-none">
        <div id="pdf-export-container">
          {slides.map((Slide, i) => (
            <div key={i} className="pdf-slide w-[1280px] h-[720px] bg-gray-50 flex items-center justify-center relative overflow-hidden">
              <Slide />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
