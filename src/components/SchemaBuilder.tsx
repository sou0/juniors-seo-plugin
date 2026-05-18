'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import type { SchemaConfig } from '@/lib/seo-store';

interface Props {
  schemas: SchemaConfig[];
  onChange: (schemas: SchemaConfig[]) => void;
  context: 'global' | 'page';
}

const GLOBAL_TYPES = [
  { value: 'Dentist', label: 'Dentista' },
  { value: 'MedicalClinic', label: 'Clínica Médica' },
  { value: 'LocalBusiness', label: 'Negócio Local (Genérico)' },
  { value: 'Organization', label: 'Organização' },
  { value: 'Corporation', label: 'Empresa (Corporation)' },
  { value: 'WebSite', label: 'WebSite' },
];

const PAGE_TYPES = [
  { value: 'WebPage', label: 'Página Web Genérica' },
  { value: 'AboutPage', label: 'Página "Sobre Nós"' },
  { value: 'ContactPage', label: 'Página de Contato' },
  { value: 'ProfilePage', label: 'Página de Perfil (Person)' },
  { value: 'FAQPage', label: 'FAQ (Dúvidas Frequentes)' },
  { value: 'MedicalProcedure', label: 'Procedimento Médico/Odontológico' },
  { value: 'MedicalSpecialty', label: 'Especialidade Médica' },
  { value: 'Article', label: 'Artigo (Geral)' },
  { value: 'BlogPosting', label: 'Postagem de Blog' },
];

export function SchemaBuilder({ schemas, onChange, context }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const addSchema = () => {
    const newSchema: SchemaConfig = {
      id: Math.random().toString(36).substr(2, 9),
      mode: 'auto',
      type: context === 'global' ? 'Dentist' : 'WebPage',
      fields: {},
      rawJson: ''
    };
    onChange([...schemas, newSchema]);
    setExpandedId(newSchema.id);
  };

  const removeSchema = (id: string) => {
    onChange(schemas.filter(s => s.id !== id));
  };

  const updateSchema = (id: string, updates: Partial<SchemaConfig>) => {
    onChange(schemas.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const updateField = (id: string, field: string, value: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
    onChange(schemas.map(s => {
      if (s.id === id) {
        return { ...s, fields: { ...s.fields, [field]: value } };
      }
      return s;
    }));
  };

  const types = context === 'global' ? GLOBAL_TYPES : PAGE_TYPES;

  const renderFields = (schema: SchemaConfig) => {
    const { type, fields } = schema;

    if (['Dentist', 'MedicalClinic', 'LocalBusiness', 'Organization', 'Corporation'].includes(type)) {
      return (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Nome</label>
              <input type="text" value={fields.name || ''} onChange={(e) => updateField(schema.id, 'name', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" placeholder="Ex: Odonto Vieira" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">URL Oficial</label>
              <input type="text" value={fields.url || ''} onChange={(e) => updateField(schema.id, 'url', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" placeholder="https://..." />
            </div>
            {['Dentist', 'MedicalClinic', 'LocalBusiness'].includes(type) && (
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Telefone</label>
                <input type="text" value={fields.telephone || ''} onChange={(e) => updateField(schema.id, 'telephone', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" placeholder="+55..." />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Logo / Imagem (URL)</label>
              <input type="text" value={fields.image || ''} onChange={(e) => updateField(schema.id, 'image', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" placeholder="/images/logo.png" />
            </div>
          </div>
        </>
      );
    }

    if (type === 'FAQPage') {
      const faqs = fields.faqs || [];
      return (
        <div className="space-y-4">
          <p className="text-xs text-gray-500 font-bold">Perguntas e Respostas</p>
          {faqs.map((faq: any, idx: number) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
            <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200 space-y-3 relative">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              <button onClick={() => updateField(schema.id, 'faqs', faqs.filter((_: any, i: number) => i !== idx))} className="absolute top-2 right-2 text-red-500 hover:text-red-700"><Trash2 size={16}/></button>
              <input type="text" value={faq.question || ''} onChange={(e) => { const n = [...faqs]; n[idx].question = e.target.value; updateField(schema.id, 'faqs', n); }} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm font-bold" placeholder="Pergunta" />
              <textarea value={faq.answer || ''} onChange={(e) => { const n = [...faqs]; n[idx].answer = e.target.value; updateField(schema.id, 'faqs', n); }} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm resize-none" rows={2} placeholder="Resposta" />
            </div>
          ))}
          <button onClick={() => updateField(schema.id, 'faqs', [...faqs, { question: '', answer: '' }])} className="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"><Plus size={16}/> Adicionar Pergunta</button>
        </div>
      );
    }

    if (['Article', 'BlogPosting'].includes(type)) {
      return (
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">Título do Artigo</label>
            <input type="text" value={fields.headline || ''} onChange={(e) => updateField(schema.id, 'headline', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">Descrição</label>
            <textarea value={fields.description || ''} onChange={(e) => updateField(schema.id, 'description', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm resize-none" rows={2} />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Autor (Nome)</label>
            <input type="text" value={fields.author || ''} onChange={(e) => updateField(schema.id, 'author', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Imagem Principal (URL)</label>
            <input type="text" value={fields.image || ''} onChange={(e) => updateField(schema.id, 'image', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" />
          </div>
        </div>
      );
    }

    if (type === 'ProfilePage') {
      return (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Nome da Pessoa</label>
            <input type="text" value={fields.name || ''} onChange={(e) => updateField(schema.id, 'name', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Cargo / Especialidade</label>
            <input type="text" value={fields.jobTitle || ''} onChange={(e) => updateField(schema.id, 'jobTitle', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" placeholder="Ex: Ortodontista" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">Foto de Perfil (URL)</label>
            <input type="text" value={fields.image || ''} onChange={(e) => updateField(schema.id, 'image', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" />
          </div>
        </div>
      );
    }

    // Default for WebPage, MedicalProcedure, etc
    return (
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">Nome / Título</label>
          <input type="text" value={fields.name || ''} onChange={(e) => updateField(schema.id, 'name', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">Descrição</label>
          <textarea value={fields.description || ''} onChange={(e) => updateField(schema.id, 'description', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm resize-none" rows={2} />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <label className="block text-sm font-bold text-gray-700">Painel de Dados Estruturados Múltiplos</label>
        <button onClick={addSchema} className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg font-bold text-sm flex items-center gap-1 hover:bg-blue-200 transition-colors">
          <Plus size={16} /> Adicionar Schema
        </button>
      </div>

      {schemas.length === 0 ? (
        <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 text-sm">
          Nenhum schema configurado.
        </div>
      ) : (
        <div className="space-y-4">
          {schemas.map((schema, index) => {
            const isExpanded = expandedId === schema.id;
            return (
              <div key={schema.id} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <div 
                  className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => setExpandedId(isExpanded ? null : schema.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </div>
                    <span className="font-bold text-gray-800">{schema.type}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-600 font-bold uppercase">{schema.mode === 'auto' ? 'Visual' : 'Bruto'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); removeSchema(schema.id); }}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                    {isExpanded ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-4 pt-0 border-t border-gray-200 mt-4 space-y-6">
                    <div className="flex gap-4 mt-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" checked={schema.mode === 'auto'} onChange={() => updateSchema(schema.id, { mode: 'auto' })} className="w-4 h-4 text-blue-600" />
                        <span className="font-bold text-gray-700 text-sm">Construtor Visual</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" checked={schema.mode === 'custom'} onChange={() => updateSchema(schema.id, { mode: 'custom' })} className="w-4 h-4 text-blue-600" />
                        <span className="font-bold text-gray-700 text-sm">Texto Bruto (Avançado)</span>
                      </label>
                    </div>

                    {schema.mode === 'auto' ? (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-700 mb-1">Tipo Principal</label>
                          <select 
                            value={schema.type} 
                            onChange={(e) => updateSchema(schema.id, { type: e.target.value, fields: {} })}
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none text-sm bg-white"
                          >
                            {types.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                          </select>
                        </div>
                        <div className="pt-4 border-t border-gray-200">
                          {renderFields(schema)}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">JSON-LD Customizado</label>
                        <textarea
                          rows={6}
                          placeholder="{ '@context': 'https://schema.org', '@type': '...' }"
                          value={schema.rawJson || ''}
                          onChange={(e) => updateSchema(schema.id, { rawJson: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none font-mono text-sm bg-white"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
