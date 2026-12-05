'use client';

import React, { useState } from 'react';
import {
  X,
  Search,
  UserCheck,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Edit3,
} from 'lucide-react';
import { GuestRecord, MenuType } from '@/core/rsvp/types';
import { ASSETS_MANIFEST } from '@/config/assets.manifest';

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModalStep = 'search' | 'already-confirmed-prompt' | 'form' | 'success';

export const RsvpModal: React.FC<RsvpModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<ModalStep>('search');

  // Estado del buscador dual
  const [nombreQuery, setNombreQuery] = useState('');
  const [apellidosQuery, setApellidosQuery] = useState('');
  const [searchResults, setSearchResults] = useState<GuestRecord[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Invitado seleccionado y campos del formulario
  const [selectedGuest, setSelectedGuest] = useState<GuestRecord | null>(null);
  const [asistencia, setAsistencia] = useState<'sí' | 'no'>('sí');
  const [menu, setMenu] = useState<MenuType>('adulto');
  const [alergias, setAlergias] = useState('');
  const [comentarios, setComentarios] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [wasUpdate, setWasUpdate] = useState(false);

  if (!isOpen) return null;

  const isNombreValid = nombreQuery.trim().length >= 4;

  const isGuestAlreadyConfirmed = (guest: GuestRecord): boolean => {
    const status = (guest.asistencia || '').trim().toUpperCase();
    return status !== '' && status !== 'PENDIENTE';
  };

  const resetModal = () => {
    setStep('search');
    setNombreQuery('');
    setApellidosQuery('');
    setSearchResults([]);
    setHasSearched(false);
    setErrorMsg(null);
    setSelectedGuest(null);
    setAsistencia('sí');
    setMenu('adulto');
    setAlergias('');
    setComentarios('');
    setWasUpdate(false);
    onClose();
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isNombreValid) {
      setErrorMsg('Por favor, introduce al menos 4 letras de tu nombre.');
      return;
    }

    setIsSearching(true);
    setErrorMsg(null);

    try {
      const params = new URLSearchParams({
        nombre: nombreQuery.trim(),
        apellidos: apellidosQuery.trim(),
      });

      const res = await fetch(`/api/rsvp/search?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Error al buscar invitado');
      }

      setSearchResults(data.guests || []);
      setHasSearched(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error inesperado al buscar');
    } finally {
      setIsSearching(false);
    }
  };

  const loadGuestDataIntoForm = (guest: GuestRecord) => {
    setSelectedGuest(guest);
    setAsistencia(guest.asistencia === 'no' ? 'no' : 'sí');
    setMenu(guest.menu === 'niño' ? 'niño' : 'adulto');
    setAlergias(guest.alergias ?? '');
    setComentarios(guest.comentarios ?? '');
    setErrorMsg(null);
  };

  const handleSelectGuest = (guest: GuestRecord) => {
    loadGuestDataIntoForm(guest);
    if (isGuestAlreadyConfirmed(guest)) {
      setStep('already-confirmed-prompt');
    } else {
      setStep('form');
    }
  };

  const handleConfirmEdit = () => {
    if (selectedGuest) {
      loadGuestDataIntoForm(selectedGuest);
    }
    setStep('form');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGuest) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedGuest.id,
          asistencia,
          menu,
          alergias,
          comentarios,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'No se pudo guardar tu confirmación');
      }

      setWasUpdate(Boolean(data.result?.isUpdate));
      setStep('success');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error al enviar confirmación');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs overflow-y-auto"
    >
      <div className="relative w-full max-w-lg rounded-2xl border-2 border-gold/50 bg-paper p-6 sm:p-8 shadow-2xl text-ink my-8">
        {/* Botón cierre */}
        <button
          type="button"
          onClick={resetModal}
          aria-label="Cerrar formulario de asistencia"
          className="absolute right-4 top-4 rounded-full p-2 text-ink-muted hover:bg-olive/10 hover:text-olive-dark transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* CABECERA */}
        <div className="text-center mb-6">
          <h2
            id="rsvp-modal-title"
            className="font-serif text-2xl sm:text-3xl font-semibold text-olive-dark"
          >
            Confirmación de Asistencia
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Bárbara &amp; Jesús · 06 de Marzo
          </p>
          <p className="mt-2 inline-block rounded-full bg-gold/15 px-4 py-1 text-sm font-bold text-olive-dark underline decoration-gold decoration-1 underline-offset-4">
            {ASSETS_MANIFEST.rsvp.deadlineText}
          </p>
        </div>

        {/* ALERTA DE ERROR */}
        {errorMsg && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3.5 text-sm text-red-800"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* PASO 1: BUSCADOR DUAL NOMBRE / APELLIDOS */}
        {step === 'search' && (
          <div>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="search-nombre"
                    className="block text-xs font-semibold uppercase tracking-wider text-olive-dark mb-1"
                  >
                    Nombre * (mín. 4 letras)
                  </label>
                  <input
                    id="search-nombre"
                    type="text"
                    value={nombreQuery}
                    onChange={(e) => setNombreQuery(e.target.value)}
                    placeholder="Ej. Bárbara"
                    className="w-full rounded-xl border border-olive/30 bg-white px-3.5 py-2.5 text-base text-ink focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="search-apellidos"
                    className="block text-xs font-semibold uppercase tracking-wider text-olive-dark mb-1"
                  >
                    Apellidos (opcional)
                  </label>
                  <input
                    id="search-apellidos"
                    type="text"
                    value={apellidosQuery}
                    onChange={(e) => setApellidosQuery(e.target.value)}
                    placeholder="Ej. García"
                    className="w-full rounded-xl border border-olive/30 bg-white px-3.5 py-2.5 text-base text-ink focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!isNombreValid || isSearching}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-olive px-6 py-3 text-base font-medium text-paper transition-all hover:bg-olive-dark disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSearching ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Buscando invitación...</span>
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    <span>Buscar mi nombre</span>
                  </>
                )}
              </button>
            </form>

            {/* RESULTADOS DE BÚSQUEDA */}
            {hasSearched && (
              <div className="mt-6">
                {searchResults.length === 0 ? (
                  <p className="rounded-xl bg-paper-warm p-4 text-center text-sm text-ink-muted">
                    No hemos encontrado ningún invitado con esos datos. Revisa que esté
                    bien escrito o prueba solo con tu nombre.
                  </p>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Selecciona tu nombre:
                    </p>
                    <ul className="divide-y divide-olive/15 rounded-xl border border-olive/25 bg-white overflow-hidden">
                      {searchResults.map((guest) => (
                        <li key={guest.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectGuest(guest)}
                            className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-paper-warm transition-colors cursor-pointer"
                          >
                            <div>
                              <span className="font-semibold text-ink">
                                {guest.nombre} {guest.apellidos}
                              </span>
                              {isGuestAlreadyConfirmed(guest) && (
                                <span className="ml-2 inline-block rounded-full bg-gold/25 px-2.5 py-0.5 text-[11px] font-semibold text-olive-dark">
                                  Confirmado ({guest.asistencia})
                                </span>
                              )}
                            </div>
                            <UserCheck className="h-4 w-4 text-olive" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* PASO 2: AVISO DE RESPUESTA PREVIA + RESUMEN DE DATOS ACTUALES */}
        {step === 'already-confirmed-prompt' && selectedGuest && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
                <Edit3 className="h-6 w-6" />
              </div>

              <h3 className="font-serif text-xl font-semibold text-olive-dark">
                ¡Hola, {selectedGuest.nombre}! Ya habías confirmado
              </h3>

              <p className="mt-1.5 text-sm text-ink-muted">
                Estos son los datos que tenemos registrados actualmente para ti:
              </p>
            </div>

            {/* Resumen de la fila actual en Google Sheets */}
            <div className="rounded-xl border border-olive/25 bg-paper-warm/80 p-4 text-sm space-y-1.5">
              <p>
                <span className="font-semibold text-olive-dark">Asistencia:</span>{' '}
                <span className="uppercase font-bold">
                  {selectedGuest.asistencia === 'sí' ? 'Sí, asistiré' : 'No podré asistir'}
                </span>
              </p>
              <p>
                <span className="font-semibold text-olive-dark">Menú:</span>{' '}
                {selectedGuest.menu === 'niño' ? 'Niño' : 'Adulto'}
              </p>
              <p>
                <span className="font-semibold text-olive-dark">Alergias / Intolerancias:</span>{' '}
                {selectedGuest.alergias || 'Ninguna indicada'}
              </p>
              <p>
                <span className="font-semibold text-olive-dark">Comentarios:</span>{' '}
                {selectedGuest.comentarios || 'Sin comentarios'}
              </p>
            </div>

            <p className="text-center text-sm font-medium text-ink">
              ¿Quieres modificar tu confirmación?
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep('search')}
                className="flex-1 rounded-full border border-olive/30 px-4 py-2.5 text-sm font-medium text-ink hover:bg-paper-warm cursor-pointer"
              >
                No, dejar como está
              </button>
              <button
                type="button"
                onClick={handleConfirmEdit}
                className="flex-1 rounded-full bg-olive px-4 py-2.5 text-sm font-medium text-paper hover:bg-olive-dark cursor-pointer"
              >
                Sí, modificar confirmación
              </button>
            </div>
          </div>
        )}

        {/* PASO 3: FORMULARIO DE CONFIRMACIÓN (PRE-CARGADO SI YA EXISTÍA) */}
        {step === 'form' && selectedGuest && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between border-b border-olive/15 pb-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-ink-muted">Invitado</p>
                <p className="font-serif text-xl font-semibold text-olive-dark">
                  {selectedGuest.nombre} {selectedGuest.apellidos}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep('search')}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-olive-dark cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Cambiar
              </button>
            </div>

            {/* Asistencia */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-olive-dark mb-1.5">
                ¿Nos acompañarás este día? *
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAsistencia('sí')}
                  className={`rounded-xl border py-2.5 px-3 text-sm font-semibold transition-all cursor-pointer ${
                    asistencia === 'sí'
                      ? 'border-olive bg-olive text-paper shadow-xs'
                      : 'border-olive/25 bg-white text-ink hover:bg-paper-warm'
                  }`}
                >
                  Sí, allí estaré
                </button>
                <button
                  type="button"
                  onClick={() => setAsistencia('no')}
                  className={`rounded-xl border py-2.5 px-3 text-sm font-semibold transition-all cursor-pointer ${
                    asistencia === 'no'
                      ? 'border-olive-dark bg-olive-dark text-paper shadow-xs'
                      : 'border-olive/25 bg-white text-ink hover:bg-paper-warm'
                  }`}
                >
                  No podré asistir
                </button>
              </div>
            </div>

            {/* Desplegable Menú */}
            <div>
              <label
                htmlFor="rsvp-menu"
                className="block text-xs font-semibold uppercase tracking-wider text-olive-dark mb-1"
              >
                Tipo de menú
              </label>
              <select
                id="rsvp-menu"
                value={menu}
                onChange={(e) => setMenu(e.target.value as MenuType)}
                className="w-full rounded-xl border border-olive/30 bg-white px-3.5 py-2.5 text-base text-ink focus:border-olive focus:outline-none"
              >
                <option value="adulto">Menú Adulto</option>
                <option value="niño">Menú Niño</option>
              </select>
            </div>

            {/* Alergias */}
            <div>
              <label
                htmlFor="rsvp-alergias"
                className="block text-xs font-semibold uppercase tracking-wider text-olive-dark mb-1"
              >
                Alergias, intolerancias o menú especial
              </label>
              <input
                id="rsvp-alergias"
                type="text"
                value={alergias}
                onChange={(e) => setAlergias(e.target.value)}
                placeholder="Ej. Celíaco, alergia a frutos secos, vegetariano..."
                className="w-full rounded-xl border border-olive/30 bg-white px-3.5 py-2.5 text-base text-ink focus:border-olive focus:outline-none"
              />
            </div>

            {/* Comentarios libres */}
            <div>
              <label
                htmlFor="rsvp-comentarios"
                className="block text-xs font-semibold uppercase tracking-wider text-olive-dark mb-1"
              >
                Comentarios o peticiones especiales
              </label>
              <textarea
                id="rsvp-comentarios"
                rows={3}
                value={comentarios}
                onChange={(e) => setComentarios(e.target.value)}
                placeholder="Cualquier mensaje o detalle que quieras compartir con nosotros..."
                className="w-full rounded-xl border border-olive/30 bg-white px-3.5 py-2 text-base text-ink focus:border-olive focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-olive px-6 py-3 text-base font-medium text-paper shadow-md transition-all hover:bg-olive-dark disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Guardando respuesta...</span>
                </>
              ) : (
                <span>
                  {isGuestAlreadyConfirmed(selectedGuest)
                    ? 'Actualizar confirmación'
                    : 'Enviar confirmación'}
                </span>
              )}
            </button>
          </form>
        )}

        {/* PASO 4: PANTALLA DE ÉXITO */}
        {step === 'success' && selectedGuest && (
          <div className="text-center space-y-4 py-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-olive/15 text-olive">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-olive-dark">
              {wasUpdate ? '¡Respuesta actualizada!' : '¡Gracias por confirmar!'}
            </h3>
            <p className="text-base text-ink leading-relaxed">
              Hemos guardado los datos de{' '}
              <strong>
                {selectedGuest.nombre} {selectedGuest.apellidos}
              </strong>{' '}
              correctamente. ¡Nos vemos en La Comarca!
            </p>
            <button
              type="button"
              onClick={resetModal}
              className="mt-2 rounded-full bg-olive px-7 py-2.5 text-sm font-medium text-paper hover:bg-olive-dark cursor-pointer"
            >
              Volver a la invitación
            </button>
          </div>
        )}
      </div>
    </div>
  );
};