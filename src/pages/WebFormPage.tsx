import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Cake,
  Check,
  CheckCircle2,
  Globe,
  HelpCircle,
  Languages,
  LayoutTemplate,
  Link2,
  MapPin,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  FORM_BRAND,
  MONTHS,
  formTranslations,
  type FormLanguage,
  type PageTypeOption,
} from '../content/webFormConfig';

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface FormValues {
  nombreEmpresaCliente: string;
  actividad: string;
  tieneSitioWeb: 'si' | 'no';
  sitioWebActual: string;
  estadoDominio: '' | 'tiene_dominio' | 'cotizar_dominio';
  dominioDeseado: string;
  tipoPagina: string;
  idiomaPrincipalWeb: '' | 'en_es' | 'es_en';
  objetivos: string[];
  otrosObjetivosTexto: string;
  secciones: string[];
  otraSeccionTexto: string;
  funcionalidadesExtra: string[];
  otraFuncionalidadTexto: string;
  tieneLogo: string;
  enlaceLogo: string;
  tieneFotos: string;
  enlaceFotos: string;
  tieneTextos: string;
  enlaceTextos: string;
  estiloVisual: string;
  colores: string;
  referencias: string;
  mediosContacto: string[];
  // Step 17: Datos del negocio para la web
  emailNegocio: string;
  whatsappNegocio: string;
  telefonoNegocio: string;
  direccionNegocioLinea1: string;
  direccionNegocioLinea2: string;
  codigoPostalNegocio: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  otraRedSocial: string;
  // Step 18: Datos personales de contacto
  nombre: string;
  correo: string;
  whatsapp: string;
  ciudad: string;
  direccionCasaLinea1: string;
  direccionCasaLinea2: string;
  codigoPostalCasa: string;
  cumpleanosMes: string;
  cumpleanosDia: string;
}

const INITIAL_VALUES: FormValues = {
  nombreEmpresaCliente: '',
  actividad: '',
  tieneSitioWeb: 'no',
  sitioWebActual: '',
  estadoDominio: '',
  dominioDeseado: '',
  tipoPagina: '',
  idiomaPrincipalWeb: '',
  objetivos: [],
  otrosObjetivosTexto: '',
  secciones: [],
  otraSeccionTexto: '',
  funcionalidadesExtra: [],
  otraFuncionalidadTexto: '',
  tieneLogo: '',
  enlaceLogo: '',
  tieneFotos: '',
  enlaceFotos: '',
  tieneTextos: '',
  enlaceTextos: '',
  estiloVisual: '',
  colores: '',
  referencias: '',
  mediosContacto: [],
  emailNegocio: '',
  whatsappNegocio: '',
  telefonoNegocio: '',
  direccionNegocioLinea1: '',
  direccionNegocioLinea2: '',
  codigoPostalNegocio: '',
  instagramUrl: '',
  facebookUrl: '',
  tiktokUrl: '',
  otraRedSocial: '',
  nombre: '',
  correo: '',
  whatsapp: '',
  ciudad: '',
  direccionCasaLinea1: '',
  direccionCasaLinea2: '',
  codigoPostalCasa: '',
  cumpleanosMes: '',
  cumpleanosDia: '',
};

const DRAFT_STORAGE_KEY = 'rlr_web_form_draft_v1';
const TOTAL_STEPS = 19; // 1 (Intro) + 17 preguntas (2..18) + 1 (Éxito 19)
const VISIBLE_QUESTIONS = 17;
const STYLE_STEP = 13;

type FormErrors = Partial<Record<keyof FormValues | 'cumpleanos', string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatCompositeAddress(line1: string, line2: string, zip: string): string {
  const parts = [line1.trim(), line2.trim()].filter(Boolean);
  const cleanZip = zip.trim();
  if (cleanZip) {
    parts.push(`ZIP ${cleanZip}`);
  }
  return parts.join(', ');
}

function getPageTypeIcon(id: PageTypeOption['id']) {
  switch (id) {
    case 'informativa':
      return Globe;
    case 'landing':
      return LayoutTemplate;
    case 'corporativa':
      return Building2;
    case 'no_seguro':
      return HelpCircle;
  }
}

export const WebFormPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [lang, setLang] = useState<FormLanguage>('es');
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [draftRestored, setDraftRestored] = useState(false);
  const [hasHydratedDraft, setHasHydratedDraft] = useState(false);

  const t = formTranslations[lang];
  const months = MONTHS[lang];

  // Título dinámico de pestaña
  useEffect(() => {
    document.title =
      lang === 'es'
        ? 'Rueda La Rola Media | Formulario de Requerimientos Web'
        : 'Rueda La Rola Media | Website Project Brief';
  }, [lang]);

  // Fondo claro en body (evita que el negro de la home se vea al hacer overscroll)
  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#FAF9FC';
    return () => {
      document.body.style.backgroundColor = prevBg;
    };
  }, []);

  // Restaurar borrador guardado automáticamente en localStorage (solo cliente)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          values?: Partial<FormValues>;
          currentStep?: number;
          lang?: FormLanguage;
        };
        if (parsed.values && typeof parsed.values === 'object') {
          setValues((prev) => ({ ...prev, ...parsed.values }));
          if (parsed.lang === 'es' || parsed.lang === 'en') {
            setLang(parsed.lang);
          }
          if (
            typeof parsed.currentStep === 'number' &&
            parsed.currentStep >= 2 &&
            parsed.currentStep <= 18
          ) {
            setCurrentStep(parsed.currentStep);
            setDraftRestored(true);
          }
        }
      }
    } catch {
      // Ignorar errores de almacenamiento (navegación privada, etc.)
    } finally {
      setHasHydratedDraft(true);
    }
  }, []);

  // Guardar borrador automáticamente cada vez que cambia el estado
  useEffect(() => {
    if (!hasHydratedDraft) return;
    try {
      if (currentStep === 19) {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
        return;
      }
      const hasAnyData =
        currentStep > 1 ||
        values.nombreEmpresaCliente.trim().length > 0 ||
        values.actividad.trim().length > 0;
      if (hasAnyData) {
        window.localStorage.setItem(
          DRAFT_STORAGE_KEY,
          JSON.stringify({ values, currentStep, lang })
        );
      }
    } catch {
      // Ignorar errores de cuota/privacidad
    }
  }, [values, currentStep, lang, hasHydratedDraft]);

  const switchLanguage = (nextLang: FormLanguage) => {
    if (nextLang === lang) return;
    const prevT = formTranslations[lang];
    const nextT = formTranslations[nextLang];

    const mapList = (
      selected: string[],
      fromOpts: readonly string[],
      toOpts: readonly string[]
    ) =>
      selected.map((val) => {
        const idx = fromOpts.indexOf(val);
        return idx >= 0 && toOpts[idx] ? toOpts[idx] : val;
      });

    setValues((prev) => ({
      ...prev,
      objetivos: mapList(prev.objetivos, prevT.p6_options, nextT.p6_options),
      secciones: mapList(prev.secciones, prevT.p7_options, nextT.p7_options),
      funcionalidadesExtra: mapList(
        prev.funcionalidadesExtra,
        prevT.pFeat_options,
        nextT.pFeat_options
      ),
      mediosContacto: mapList(prev.mediosContacto, prevT.p14_options, nextT.p14_options),
    }));
    setErrors({});
    setLang(nextLang);
  };

  const selectedMonthInfo = useMemo(
    () => months.find((m) => m.value === values.cumpleanosMes),
    [months, values.cumpleanosMes]
  );
  const maxDaysInMonth = selectedMonthInfo?.days ?? 31;

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'cumpleanosMes') {
        const nextMonth = months.find((m) => m.value === value);
        const maxDays = nextMonth?.days ?? 31;
        if (prev.cumpleanosDia && Number(prev.cumpleanosDia) > maxDays) {
          next.cumpleanosDia = String(maxDays).padStart(2, '0');
        }
      }
      return next;
    });

    setErrors((prev) => {
      if (!prev[key] && !(key === 'cumpleanosMes' || key === 'cumpleanosDia')) return prev;
      const copy = { ...prev };
      delete copy[key];
      if (key === 'cumpleanosMes' || key === 'cumpleanosDia') {
        delete copy.cumpleanos;
      }
      return copy;
    });
  };

  const toggleMultiOption = (
    key: 'objetivos' | 'secciones' | 'funcionalidadesExtra' | 'mediosContacto',
    option: string
  ) => {
    const current = values[key];
    const nextVal = current.includes(option)
      ? current.filter((item) => item !== option)
      : [...current, option];
    updateField(key, nextVal);
  };

  const validateStep = (step: number): boolean => {
    const nextErrors: FormErrors = {};

    switch (step) {
      case 2:
        if (values.nombreEmpresaCliente.trim().length < 2) {
          nextErrors.nombreEmpresaCliente = t.valMin2Char;
        }
        break;
      case 3:
        if (values.actividad.trim().length < 5) {
          nextErrors.actividad = t.valDescMore;
        }
        break;
      case 5:
        if (!values.tipoPagina) {
          nextErrors.tipoPagina = t.valSelectOpt;
        }
        break;
      case 6:
        if (!values.idiomaPrincipalWeb) {
          nextErrors.idiomaPrincipalWeb = t.valSelectOpt;
        }
        break;
      case 7:
        if (values.objetivos.length < 1) {
          nextErrors.objetivos = t.valMin1Obj;
        }
        break;
      case 8:
        if (values.secciones.length < 1) {
          nextErrors.secciones = t.valMin1Sec;
        }
        break;
      case 10:
        if (!values.tieneLogo) {
          nextErrors.tieneLogo = t.valSelectOpt;
        }
        break;
      case 11:
        if (!values.tieneFotos) {
          nextErrors.tieneFotos = t.valSelectOpt;
        }
        break;
      case 12:
        if (!values.tieneTextos) {
          nextErrors.tieneTextos = t.valSelectOpt;
        }
        break;
      case 13:
        if (!values.estiloVisual) {
          nextErrors.estiloVisual = t.valSelectOpt;
        }
        break;
      case 14:
        if (values.colores.trim().length < 2) {
          nextErrors.colores = t.valMin2Char;
        }
        break;
      case 16:
        if (values.mediosContacto.length < 1) {
          nextErrors.mediosContacto = t.valMin1Medio;
        }
        break;
      case 17:
        if (!EMAIL_REGEX.test(values.emailNegocio.trim())) {
          nextErrors.emailNegocio = t.valEmailForm;
        }
        if (values.whatsappNegocio.replace(/\D/g, '').length < 8) {
          nextErrors.whatsappNegocio = t.valWhatsappBiz;
        }
        break;
      case 18:
        if (values.nombre.trim().length < 3) {
          nextErrors.nombre = t.valNameReq;
        }
        if (!EMAIL_REGEX.test(values.correo.trim())) {
          nextErrors.correo = t.valEmailReq;
        }
        if (values.whatsapp.replace(/\D/g, '').length < 8) {
          nextErrors.whatsapp = t.valPhoneReq;
        }
        if (values.ciudad.trim().length < 2) {
          nextErrors.ciudad = t.valCityReq;
        }
        if (
          (values.cumpleanosMes && !values.cumpleanosDia) ||
          (!values.cumpleanosMes && values.cumpleanosDia)
        ) {
          nextErrors.cumpleanos = t.valBirthdayIncomplete;
        }
        break;
      default:
        break;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const nextStep = () => {
    if (!validateStep(currentStep)) return;
    setDraftRestored(false);
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((s) => s + 1);
      scrollToTop();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setErrors({});
      setDraftRestored(false);
      setCurrentStep((s) => s - 1);
      scrollToTop();
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isSubmitting) return;
    if (!validateStep(18)) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const redesSociales = [
      values.instagramUrl.trim() ? `IG: ${values.instagramUrl.trim()}` : '',
      values.facebookUrl.trim() ? `FB: ${values.facebookUrl.trim()}` : '',
      values.tiktokUrl.trim() ? `TT: ${values.tiktokUrl.trim()}` : '',
      values.otraRedSocial.trim() ? `Otra: ${values.otraRedSocial.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const direccionNegocio = formatCompositeAddress(
      values.direccionNegocioLinea1,
      values.direccionNegocioLinea2,
      values.codigoPostalNegocio
    );

    const direccionCasa = formatCompositeAddress(
      values.direccionCasaLinea1,
      values.direccionCasaLinea2,
      values.codigoPostalCasa
    );

    const monthNameEs =
      MONTHS.es.find((m) => m.value === values.cumpleanosMes)?.label ?? '';
    const cumpleanos =
      monthNameEs && values.cumpleanosDia
        ? `${Number(values.cumpleanosDia)} de ${monthNameEs}`
        : '';

    const idiomaPrincipalWeb =
      values.idiomaPrincipalWeb === 'en_es'
        ? 'Bilingüe (Inglés principal + Español)'
        : values.idiomaPrincipalWeb === 'es_en'
          ? 'Bilingüe (Español principal + Inglés)'
          : 'Bilingüe (EN/ES)';

    const dominioEstadoTexto =
      values.estadoDominio === 'tiene_dominio'
        ? 'Ya tiene dominio'
        : values.estadoDominio === 'cotizar_dominio'
          ? 'Cotizar/registrar (.com)'
          : '';

    const dominioDeseado = [
      values.dominioDeseado.trim(),
      dominioEstadoTexto ? `(${dominioEstadoTexto})` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const sitioWebActual =
      values.tieneSitioWeb === 'si'
        ? values.sitioWebActual.trim() || 'Sí (no especificó URL)'
        : dominioDeseado
          ? `No tiene | Dominio deseado: ${dominioDeseado}`
          : 'No tiene';

    const objetivosFinal = values.objetivos
      .map((item) =>
        item === t.p6_otherOption && values.otrosObjetivosTexto.trim()
          ? `${item}: ${values.otrosObjetivosTexto.trim()}`
          : item
      )
      .join(', ');

    const seccionesFinal = values.secciones
      .map((item) =>
        item === t.p7_otherOption && values.otraSeccionTexto.trim()
          ? `${item}: ${values.otraSeccionTexto.trim()}`
          : item
      )
      .join(', ');

    const funcionalidadesFinal = values.funcionalidadesExtra
      .map((item) =>
        item === t.pFeat_otherOption && values.otraFuncionalidadTexto.trim()
          ? `${item}: ${values.otraFuncionalidadTexto.trim()}`
          : item
      )
      .join(', ');

    const seccionesConExtras = [
      seccionesFinal,
      funcionalidadesFinal ? `Extras: ${funcionalidadesFinal}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const enlacesMaterial = [
      values.enlaceLogo.trim() ? `Logo: ${values.enlaceLogo.trim()}` : '',
      values.enlaceFotos.trim() ? `Fotos: ${values.enlaceFotos.trim()}` : '',
      values.enlaceTextos.trim() ? `Textos: ${values.enlaceTextos.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const tieneLogoText =
      values.tieneLogo === 'si'
        ? values.enlaceLogo.trim()
          ? `Sí (${values.enlaceLogo.trim()})`
          : 'Sí'
        : 'No';

    const tieneFotosBase =
      values.tieneFotos === 'si' ? 'Sí' : values.tieneFotos === 'algunas' ? 'Algunas' : 'No';
    const tieneFotosText =
      (values.tieneFotos === 'si' || values.tieneFotos === 'algunas') && values.enlaceFotos.trim()
        ? `${tieneFotosBase} (${values.enlaceFotos.trim()})`
        : tieneFotosBase;

    const tieneTextosBase =
      values.tieneTextos === 'si'
        ? 'Sí'
        : values.tieneTextos === 'ayuda'
          ? 'Necesita ayuda'
          : 'No';
    const tieneTextosText =
      values.tieneTextos === 'si' && values.enlaceTextos.trim()
        ? `${tieneTextosBase} (${values.enlaceTextos.trim()})`
        : tieneTextosBase;

    // Respaldo legible en columna Ciudad para garantizar cero pérdida de datos
    // incluso antes de actualizar las columnas AA–AF en Google Apps Script
    const ciudadConExtras = [
      values.ciudad.trim(),
      `Web: ${idiomaPrincipalWeb}`,
      direccionCasa ? `Casa: ${direccionCasa}` : '',
      cumpleanos ? `Cumpleaños: ${cumpleanos}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const payload: Record<string, string> = {
      empresa: FORM_BRAND.name,
      nombre: values.nombre.trim(),
      correo: values.correo.trim(),
      whatsapp: values.whatsapp.trim(),
      ciudad: ciudadConExtras,
      nombreEmpresaCliente: values.nombreEmpresaCliente.trim(),
      actividad: values.actividad.trim(),
      sitioWebActual,
      tipoPagina: values.tipoPagina,
      objetivos: objetivosFinal,
      secciones: seccionesConExtras,
      tieneLogo: tieneLogoText,
      tieneFotos: tieneFotosText,
      tieneTextos: tieneTextosText,
      estiloVisual: values.estiloVisual,
      colores: values.colores.trim(),
      referencias: values.referencias.trim() || 'No proporcionó',
      mediosContacto: values.mediosContacto.join(', '),
      presupuesto: '',
      inicio: '',
      emailNegocio: values.emailNegocio.trim(),
      whatsappNegocio: values.whatsappNegocio.trim(),
      telefonoNegocio: values.telefonoNegocio.trim(),
      direccionNegocio,
      redesSociales: redesSociales || 'No proporcionó',
      // Columnas dedicadas AA–AF del Apps Script actualizado
      direccionCasa,
      cumpleanos,
      idiomaPrincipalWeb,
      dominioDeseado,
      funcionalidadesExtra: funcionalidadesFinal || 'Ninguna adicional',
      enlacesMaterial: enlacesMaterial || 'No adjuntó enlace',
    };

    try {
      const iframeName = `hidden-form-target-${Date.now()}`;
      const iframe = document.createElement('iframe');
      iframe.name = iframeName;
      iframe.style.display = 'none';

      let finished = false;
      const completeSubmission = () => {
        if (finished) return;
        finished = true;
        try {
          window.localStorage.removeItem(DRAFT_STORAGE_KEY);
        } catch {
          // ignore
        }
        setIsSubmitting(false);
        setDraftRestored(false);
        setCurrentStep(19);
        scrollToTop();
        window.setTimeout(() => {
          if (form.parentNode) form.parentNode.removeChild(form);
          if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        }, 4000);
      };

      iframe.onload = completeSubmission;
      document.body.appendChild(iframe);

      const form = document.createElement('form');
      form.method = 'POST';
      form.action = FORM_BRAND.submitUrl;
      form.target = iframeName;

      for (const [key, value] of Object.entries(payload)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = String(value);
        form.appendChild(input);
      }

      document.body.appendChild(form);
      form.submit();

      window.setTimeout(completeSubmission, 2200);
      window.setTimeout(() => {
        if (form.parentNode) form.parentNode.removeChild(form);
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 15000);
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
      setSubmitError(t.errSubmit);
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitError(null);
    setDraftRestored(false);
    setCurrentStep(1);
    scrollToTop();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key !== 'Enter') return;
    const target = e.target as HTMLElement;
    if (target.tagName === 'TEXTAREA' || target.tagName === 'BUTTON' || target.tagName === 'SELECT') {
      return;
    }
    e.preventDefault();
    if (currentStep > 1 && currentStep < 18) {
      nextStep();
    }
  };

  // Materiales disponibles para el CTA de WhatsApp en el paso final
  const availableMaterialItems = useMemo(() => {
    const items: string[] = [];
    if (values.tieneLogo === 'si') items.push(t.p19_itemLogo);
    if (values.tieneFotos === 'si' || values.tieneFotos === 'algunas') items.push(t.p19_itemPhotos);
    if (values.tieneTextos === 'si') items.push(t.p19_itemTexts);
    return items;
  }, [values.tieneLogo, values.tieneFotos, values.tieneTextos, t]);

  const whatsappMaterialsHref = useMemo(() => {
    if (availableMaterialItems.length === 0) return '';
    const project = values.nombreEmpresaCliente.trim() || 'mi negocio';
    const text = t.p19_whatsappGreeting
      .replace('{project}', project)
      .replace('{items}', availableMaterialItems.join(', '));
    return `https://wa.me/${FORM_BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [availableMaterialItems, values.nombreEmpresaCliente, t]);

  const currentVisibleStep = currentStep - 1;
  const progressPercent = Math.min(100, Math.max(0, (currentVisibleStep / VISIBLE_QUESTIONS) * 100));
  const containerWidth = currentStep === STYLE_STEP ? 'max-w-3xl' : 'max-w-2xl';

  const inputBase =
    'w-full px-4 py-3.5 rounded-xl border bg-white text-slate-900 placeholder:text-slate-400 text-base transition-all focus:outline-none focus:ring-2 focus:ring-[#A21E7E]/25 focus:border-[#A21E7E]';
  const inputError = 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500';
  const inputNormal = 'border-slate-200 hover:border-slate-300';

  const showOtherGoalInput = values.objetivos.includes(t.p6_otherOption);
  const showOtherSectionInput = values.secciones.includes(t.p7_otherOption);
  const showOtherFeatureInput = values.funcionalidadesExtra.includes(t.pFeat_otherOption);

  return (
    <div className="relative isolate min-h-screen bg-[#FAF9FC] text-slate-900 flex flex-col justify-between py-5 sm:py-10 px-4 sm:px-6 lg:px-8 selection:bg-[#D81684]/15 selection:text-[#5B2D90]">
      {/* Fondo sutil en tonos claros / blancos */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 12% 10%, rgba(216, 22, 132, 0.045) 0%, transparent 45%), radial-gradient(circle at 88% 85%, rgba(91, 45, 144, 0.05) 0%, transparent 48%), #FAF9FC',
        }}
      />

      {/* Cabecera */}
      <header
        className={`relative z-10 ${containerWidth} mx-auto w-full flex items-center justify-between mb-5 sm:mb-8 transition-all duration-300`}
      >
        <div className="flex items-center gap-3 min-h-[40px]">
          {currentStep > 1 ? (
            <div className="flex items-center gap-2.5">
              <img
                src={FORM_BRAND.logoUrl}
                alt={FORM_BRAND.name}
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <span className="text-sm font-semibold text-slate-700 tracking-tight hidden sm:inline">
                {FORM_BRAND.name}
              </span>
            </div>
          ) : (
            <span className="inline-flex items-center rounded-full bg-white border border-slate-200/80 px-3 py-1 text-xs font-medium text-slate-500 shadow-2xs">
              {t.badge}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {currentStep > 1 && currentStep < 19 && (
            <span className="text-xs font-medium text-slate-400 mr-1">
              {t.stepIndicator
                .replace('{current}', String(currentVisibleStep))
                .replace('{total}', String(VISIBLE_QUESTIONS))}
            </span>
          )}

          <div
            role="group"
            aria-label="Idioma / Language"
            className="inline-flex rounded-xl bg-white border border-slate-200 p-0.5 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => switchLanguage('es')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                lang === 'es'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => switchLanguage('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Aviso sutil de borrador restaurado */}
      {draftRestored && currentStep > 1 && currentStep < 19 && (
        <div
          className={`relative z-10 ${containerWidth} mx-auto w-full mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/90 border border-[#A21E7E]/20 px-4 py-2.5 text-xs text-slate-600 shadow-2xs`}
        >
          <span>{t.draftRestored}</span>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1 font-semibold text-[#A21E7E] hover:underline cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.clearDraft}
          </button>
        </div>
      )}

      {/* Tarjeta principal en tono blanco limpio */}
      <main
        className={`relative z-10 ${containerWidth} mx-auto w-full bg-white rounded-3xl border border-slate-200/80 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.06)] p-6 sm:p-10 flex flex-col justify-center min-h-[360px] sm:min-h-[480px] transition-all duration-300`}
      >
        <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} noValidate>
          <div key={currentStep} className="animate-[revFadeUp_0.35s_ease-out_both]">
            {/* PASO 1: Bienvenida */}
            {currentStep === 1 && (
              <div className="text-center space-y-6 py-4 sm:py-6">
                <div className="mx-auto flex items-center justify-center">
                  <img
                    src={FORM_BRAND.logoUrl}
                    alt={FORM_BRAND.name}
                    width={128}
                    height={128}
                    className="h-28 w-28 sm:h-32 sm:w-32 object-contain"
                  />
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                    {t.welcomeTitle}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-500 max-w-md mx-auto leading-relaxed">
                    {t.welcomeDesc}
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-white font-semibold text-base shadow-[0_10px_25px_-8px_rgba(162,30,126,0.45)] hover:shadow-[0_14px_30px_-8px_rgba(162,30,126,0.55)] hover:-translate-y-0.5 transition-all cursor-pointer"
                    style={{
                      backgroundImage: 'linear-gradient(135deg, #5B2D90 0%, #A21E7E 55%, #D81684 100%)',
                    }}
                  >
                    {t.startBtn}
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2: Nombre de empresa */}
            {currentStep === 2 && (
              <div className="space-y-5">
                <label
                  htmlFor="nombreEmpresaCliente"
                  className="block text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug"
                >
                  {t.p2_title}
                </label>
                <input
                  id="nombreEmpresaCliente"
                  type="text"
                  value={values.nombreEmpresaCliente}
                  onChange={(e) => updateField('nombreEmpresaCliente', e.target.value)}
                  placeholder={t.p2_placeholder}
                  className={`${inputBase} py-4 text-lg ${errors.nombreEmpresaCliente ? inputError : inputNormal}`}
                  autoFocus
                />
                {errors.nombreEmpresaCliente && (
                  <p className="text-rose-600 text-sm font-medium">{errors.nombreEmpresaCliente}</p>
                )}
              </div>
            )}

            {/* PASO 3: Actividad */}
            {currentStep === 3 && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="actividad"
                    className="block text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug"
                  >
                    {t.p3_title}
                  </label>
                  <p className="text-slate-500 text-sm">{t.p3_desc}</p>
                </div>

                <textarea
                  id="actividad"
                  rows={3}
                  value={values.actividad}
                  onChange={(e) => updateField('actividad', e.target.value)}
                  placeholder={t.p3_placeholder}
                  className={`${inputBase} resize-none ${errors.actividad ? inputError : inputNormal}`}
                  autoFocus
                />
                {errors.actividad && (
                  <p className="text-rose-600 text-sm font-medium">{errors.actividad}</p>
                )}

                <div className="bg-slate-50/90 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2.5">
                    {t.p3_examplesTitle}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {t.p3_examples.map((ej) => (
                      <button
                        key={ej}
                        type="button"
                        onClick={() => updateField('actividad', ej)}
                        className="text-xs bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:border-[#A21E7E]/40 hover:text-[#5B2D90] transition-colors cursor-pointer"
                      >
                        {ej}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PASO 4: Sitio Web Actual & Dominio (.com) */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                  {t.p4_title}
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { val: 'si' as const, label: t.p4_yes },
                    { val: 'no' as const, label: t.p4_no },
                  ].map((opt) => {
                    const isSelected = values.tieneSitioWeb === opt.val;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => updateField('tieneSitioWeb', opt.val)}
                        className={`p-5 rounded-2xl border text-center font-semibold text-lg transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] text-[#7A1862] shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {values.tieneSitioWeb === 'si' ? (
                  <div className="space-y-2 pt-1">
                    <label htmlFor="sitioWebActual" className="block text-sm font-semibold text-slate-700">
                      {t.p4_subLabel}
                    </label>
                    <input
                      id="sitioWebActual"
                      type="text"
                      value={values.sitioWebActual}
                      onChange={(e) => updateField('sitioWebActual', e.target.value)}
                      placeholder={t.p4_subPlaceholder}
                      className={`${inputBase} ${inputNormal}`}
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-4 space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        {t.p4_domainStatusLabel}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {[
                          { val: 'tiene_dominio' as const, label: t.p4_domainOwned },
                          { val: 'cotizar_dominio' as const, label: t.p4_domainNeedQuote },
                        ].map((opt) => {
                          const isSelected = values.estadoDominio === opt.val;
                          return (
                            <button
                              key={opt.val}
                              type="button"
                              onClick={() => updateField('estadoDominio', opt.val)}
                              className={`p-3.5 rounded-xl border text-left text-sm font-medium transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#FDF4FA] border-[#A21E7E] text-[#7A1862]'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="dominioDeseado" className="block text-sm font-semibold text-slate-700">
                        {t.p4_desiredDomainLabel}
                      </label>
                      <p className="text-xs text-slate-500">{t.p4_desiredDomainHint}</p>
                      <input
                        id="dominioDeseado"
                        type="text"
                        value={values.dominioDeseado}
                        onChange={(e) => updateField('dominioDeseado', e.target.value)}
                        placeholder={t.p4_desiredDomainPlaceholder}
                        className={`${inputBase} py-3 text-sm ${inputNormal}`}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PASO 5: Tipo de Página */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                  {t.p5_title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {t.p5_options.map((item) => {
                    const isSelected = values.tipoPagina === item.id;
                    const Icon = getPageTypeIcon(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updateField('tipoPagina', item.id)}
                        className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 mb-2">
                          <span
                            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl ${
                              isSelected ? 'bg-[#A21E7E] text-white' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <h3
                            className={`font-semibold text-base ${
                              isSelected ? 'text-[#7A1862]' : 'text-slate-900'
                            }`}
                          >
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                      </button>
                    );
                  })}
                </div>
                {errors.tipoPagina && (
                  <p className="text-rose-600 text-sm font-medium">{errors.tipoPagina}</p>
                )}
              </div>
            )}

            {/* PASO 6: Idioma predeterminado (siempre bilingüe EN + ES) */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A21E7E] bg-[#FDF4FA] border border-[#A21E7E]/15 rounded-full px-3 py-1 mb-1">
                    <Languages className="h-3.5 w-3.5" />
                    <span>EN + ES</span>
                  </div>
                  <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                    {t.pLang_title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed">{t.pLang_desc}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {t.pLang_options.map((opt) => {
                    const isSelected = values.idiomaPrincipalWeb === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateField('idiomaPrincipalWeb', opt.id)}
                        className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <h3
                            className={`font-semibold text-base ${
                              isSelected ? 'text-[#7A1862]' : 'text-slate-900'
                            }`}
                          >
                            {opt.title}
                          </h3>
                          {isSelected && <Check className="h-4 w-4 text-[#A21E7E] shrink-0" />}
                        </div>
                        <p className="text-sm text-slate-500 leading-relaxed">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
                {errors.idiomaPrincipalWeb && (
                  <p className="text-rose-600 text-sm font-medium">{errors.idiomaPrincipalWeb}</p>
                )}
              </div>
            )}

            {/* PASO 7: Objetivos (+ cuadro condicional para "Otros objetivos") */}
            {currentStep === 7 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                    {t.p6_title}
                  </h2>
                  <p className="text-slate-500 text-sm">{t.p6_desc}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {t.p6_options.map((obj) => {
                    const isSelected = values.objetivos.includes(obj);
                    return (
                      <button
                        key={obj}
                        type="button"
                        onClick={() => toggleMultiOption('objetivos', obj)}
                        className={`p-4 rounded-xl border text-left font-medium flex items-center justify-between transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] text-[#7A1862]'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        <span>{obj}</span>
                        {isSelected && <Check className="h-4 w-4 shrink-0 text-[#A21E7E]" />}
                      </button>
                    );
                  })}
                </div>

                {showOtherGoalInput && (
                  <div className="space-y-1.5 pt-1">
                    <label htmlFor="otrosObjetivosTexto" className="block text-xs font-semibold text-slate-600">
                      {t.p6_otherLabel}
                    </label>
                    <input
                      id="otrosObjetivosTexto"
                      type="text"
                      value={values.otrosObjetivosTexto}
                      onChange={(e) => updateField('otrosObjetivosTexto', e.target.value)}
                      placeholder={t.p6_otherPlaceholder}
                      className={`${inputBase} py-3 text-sm ${inputNormal}`}
                    />
                  </div>
                )}

                {errors.objetivos && (
                  <p className="text-rose-600 text-sm font-medium">{errors.objetivos}</p>
                )}
              </div>
            )}

            {/* PASO 8: Secciones (+ cuadro condicional para "Otra") */}
            {currentStep === 8 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                    {t.p7_title}
                  </h2>
                  <p className="text-slate-500 text-sm">{t.p7_desc}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {t.p7_options.map((sec) => {
                    const isSelected = values.secciones.includes(sec);
                    return (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => toggleMultiOption('secciones', sec)}
                        className={`p-3.5 rounded-xl border text-center text-sm font-medium transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] text-[#7A1862]'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        {sec}
                      </button>
                    );
                  })}
                </div>

                {showOtherSectionInput && (
                  <div className="space-y-1.5 pt-1">
                    <label htmlFor="otraSeccionTexto" className="block text-xs font-semibold text-slate-600">
                      {t.p7_otherLabel}
                    </label>
                    <input
                      id="otraSeccionTexto"
                      type="text"
                      value={values.otraSeccionTexto}
                      onChange={(e) => updateField('otraSeccionTexto', e.target.value)}
                      placeholder={t.p7_otherPlaceholder}
                      className={`${inputBase} py-3 text-sm ${inputNormal}`}
                    />
                  </div>
                )}

                {errors.secciones && (
                  <p className="text-rose-600 text-sm font-medium">{errors.secciones}</p>
                )}
              </div>
            )}

            {/* PASO 9: Funcionalidades extra + Correo corporativo */}
            {currentStep === 9 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                    {t.pFeat_title}
                  </h2>
                  <p className="text-slate-500 text-sm">{t.pFeat_desc}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {t.pFeat_options.map((feat) => {
                    const isSelected = values.funcionalidadesExtra.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => toggleMultiOption('funcionalidadesExtra', feat)}
                        className={`p-4 rounded-xl border text-left text-sm font-medium flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] text-[#7A1862]'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        <span>{feat}</span>
                        {isSelected && <Check className="h-4 w-4 shrink-0 text-[#A21E7E]" />}
                      </button>
                    );
                  })}
                </div>

                {showOtherFeatureInput && (
                  <div className="space-y-1.5 pt-1">
                    <label
                      htmlFor="otraFuncionalidadTexto"
                      className="block text-xs font-semibold text-slate-600"
                    >
                      {t.pFeat_otherLabel}
                    </label>
                    <input
                      id="otraFuncionalidadTexto"
                      type="text"
                      value={values.otraFuncionalidadTexto}
                      onChange={(e) => updateField('otraFuncionalidadTexto', e.target.value)}
                      placeholder={t.pFeat_otherPlaceholder}
                      className={`${inputBase} py-3 text-sm ${inputNormal}`}
                    />
                  </div>
                )}
              </div>
            )}

            {/* PASO 10: Logotipo (+ enlace condicional opcional) */}
            {currentStep === 10 && (
              <div className="space-y-6">
                <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                  {t.p8_title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { val: 'si', label: t.p8_yes },
                    { val: 'no', label: t.p8_no },
                  ].map((opt) => {
                    const isSelected = values.tieneLogo === opt.val;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => updateField('tieneLogo', opt.val)}
                        className={`p-6 rounded-2xl border text-center font-semibold text-lg transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] text-[#7A1862]'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {values.tieneLogo === 'si' && (
                  <div className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-4 space-y-2">
                    <label
                      htmlFor="enlaceLogo"
                      className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                    >
                      <Link2 className="h-3.5 w-3.5 text-[#A21E7E]" />
                      {t.p8_linkLabel}
                    </label>
                    <input
                      id="enlaceLogo"
                      type="url"
                      value={values.enlaceLogo}
                      onChange={(e) => updateField('enlaceLogo', e.target.value)}
                      placeholder={t.p8_linkPlaceholder}
                      className={`${inputBase} py-3 text-sm ${inputNormal}`}
                    />
                    <p className="text-xs text-slate-500">{t.p8_linkHint}</p>
                  </div>
                )}

                {errors.tieneLogo && (
                  <p className="text-rose-600 text-sm font-medium">{errors.tieneLogo}</p>
                )}
              </div>
            )}

            {/* PASO 11: Fotografías (+ enlace condicional opcional) */}
            {currentStep === 11 && (
              <div className="space-y-6">
                <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                  {t.p9_title}
                </h2>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { val: 'si', label: t.p9_yes },
                    { val: 'algunas', label: t.p9_some },
                    { val: 'no', label: t.p9_no },
                  ].map((opt) => {
                    const isSelected = values.tieneFotos === opt.val;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => updateField('tieneFotos', opt.val)}
                        className={`p-5 rounded-2xl border text-center font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] text-[#7A1862]'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {(values.tieneFotos === 'si' || values.tieneFotos === 'algunas') && (
                  <div className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-4 space-y-2">
                    <label
                      htmlFor="enlaceFotos"
                      className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                    >
                      <Link2 className="h-3.5 w-3.5 text-[#A21E7E]" />
                      {t.p9_linkLabel}
                    </label>
                    <input
                      id="enlaceFotos"
                      type="url"
                      value={values.enlaceFotos}
                      onChange={(e) => updateField('enlaceFotos', e.target.value)}
                      placeholder={t.p9_linkPlaceholder}
                      className={`${inputBase} py-3 text-sm ${inputNormal}`}
                    />
                    <p className="text-xs text-slate-500">{t.p9_linkHint}</p>
                  </div>
                )}

                {errors.tieneFotos && (
                  <p className="text-rose-600 text-sm font-medium">{errors.tieneFotos}</p>
                )}
              </div>
            )}

            {/* PASO 12: Textos (+ enlace condicional opcional) */}
            {currentStep === 12 && (
              <div className="space-y-6">
                <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                  {t.p10_title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { val: 'si', label: t.p10_yes },
                    { val: 'no', label: t.p10_no },
                    { val: 'ayuda', label: t.p10_help },
                  ].map((opt) => {
                    const isSelected = values.tieneTextos === opt.val;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => updateField('tieneTextos', opt.val)}
                        className={`p-5 rounded-2xl border text-center font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] text-[#7A1862]'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {values.tieneTextos === 'si' && (
                  <div className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-4 space-y-2">
                    <label
                      htmlFor="enlaceTextos"
                      className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                    >
                      <Link2 className="h-3.5 w-3.5 text-[#A21E7E]" />
                      {t.p10_linkLabel}
                    </label>
                    <input
                      id="enlaceTextos"
                      type="url"
                      value={values.enlaceTextos}
                      onChange={(e) => updateField('enlaceTextos', e.target.value)}
                      placeholder={t.p10_linkPlaceholder}
                      className={`${inputBase} py-3 text-sm ${inputNormal}`}
                    />
                    <p className="text-xs text-slate-500">{t.p10_linkHint}</p>
                  </div>
                )}

                {errors.tieneTextos && (
                  <p className="text-rose-600 text-sm font-medium">{errors.tieneTextos}</p>
                )}
              </div>
            )}

            {/* PASO 13: Estilo Visual (Mockups de diseño web en tonos claros) */}
            {currentStep === 13 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                    {t.p11_title}
                  </h2>
                  <p className="text-slate-500 text-sm">{t.p11_desc}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {t.p11_options.map((style) => {
                    const isSelected = values.estiloVisual === style.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => updateField('estiloVisual', style.id)}
                        className={`group flex flex-col text-left overflow-hidden rounded-2xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#A21E7E] ring-2 ring-[#A21E7E]/20 bg-[#FDF4FA]/60 shadow-sm'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-50">
                          <img
                            src={style.image}
                            alt={style.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          {isSelected && (
                            <span className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#A21E7E] text-white shadow-sm">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>
                        <div className="p-3.5 space-y-1">
                          <h3
                            className={`font-semibold text-sm ${
                              isSelected ? 'text-[#7A1862]' : 'text-slate-900'
                            }`}
                          >
                            {style.title}
                          </h3>
                          <p className="text-xs text-slate-500 leading-relaxed">{style.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {errors.estiloVisual && (
                  <p className="text-rose-600 text-sm font-medium">{errors.estiloVisual}</p>
                )}
              </div>
            )}

            {/* PASO 14: Colores */}
            {currentStep === 14 && (
              <div className="space-y-5">
                <label
                  htmlFor="colores"
                  className="block text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug"
                >
                  {t.p12_title}
                </label>
                <input
                  id="colores"
                  type="text"
                  value={values.colores}
                  onChange={(e) => updateField('colores', e.target.value)}
                  placeholder={t.p12_placeholder}
                  className={`${inputBase} py-4 text-lg ${errors.colores ? inputError : inputNormal}`}
                  autoFocus
                />
                {errors.colores && (
                  <p className="text-rose-600 text-sm font-medium">{errors.colores}</p>
                )}
              </div>
            )}

            {/* PASO 15: Referencias */}
            {currentStep === 15 && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="referencias"
                    className="block text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug"
                  >
                    {t.p13_title}
                  </label>
                  <p className="text-slate-500 text-sm">{t.p13_desc}</p>
                </div>
                <textarea
                  id="referencias"
                  rows={3}
                  value={values.referencias}
                  onChange={(e) => updateField('referencias', e.target.value)}
                  placeholder={t.p13_placeholder}
                  className={`${inputBase} resize-none ${inputNormal}`}
                  autoFocus
                />
              </div>
            )}

            {/* PASO 16: Medios de Contacto */}
            {currentStep === 16 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                    {t.p14_title}
                  </h2>
                  <p className="text-slate-500 text-sm">{t.p14_desc}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {t.p14_options.map((item) => {
                    const isSelected = values.mediosContacto.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleMultiOption('mediosContacto', item)}
                        className={`p-4 rounded-xl border text-center font-medium text-sm transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FDF4FA] border-[#A21E7E] text-[#7A1862]'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
                {errors.mediosContacto && (
                  <p className="text-rose-600 text-sm font-medium">{errors.mediosContacto}</p>
                )}
              </div>
            )}

            {/* PASO 17: Datos del negocio para la web */}
            {currentStep === 17 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                    {t.p17_title}
                  </h2>
                  <p className="text-slate-500 text-sm">{t.p17_desc}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label
                      htmlFor="emailNegocio"
                      className="block text-xs font-semibold text-slate-500 uppercase tracking-wider"
                    >
                      {t.p17_email}
                    </label>
                    <input
                      id="emailNegocio"
                      type="email"
                      value={values.emailNegocio}
                      onChange={(e) => updateField('emailNegocio', e.target.value)}
                      placeholder={t.p17_emailPlaceholder}
                      className={`${inputBase} ${errors.emailNegocio ? inputError : inputNormal}`}
                    />
                    {errors.emailNegocio && (
                      <p className="text-rose-600 text-xs font-medium">{errors.emailNegocio}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="whatsappNegocio"
                      className="block text-xs font-semibold text-slate-500 uppercase tracking-wider"
                    >
                      {t.p17_whatsapp}
                    </label>
                    <input
                      id="whatsappNegocio"
                      type="tel"
                      value={values.whatsappNegocio}
                      onChange={(e) => updateField('whatsappNegocio', e.target.value)}
                      placeholder={t.p17_phonePlaceholder}
                      className={`${inputBase} ${errors.whatsappNegocio ? inputError : inputNormal}`}
                    />
                    {errors.whatsappNegocio && (
                      <p className="text-rose-600 text-xs font-medium">{errors.whatsappNegocio}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="telefonoNegocio"
                      className="block text-xs font-semibold text-slate-500 uppercase tracking-wider"
                    >
                      {t.p17_phone}
                    </label>
                    <input
                      id="telefonoNegocio"
                      type="tel"
                      value={values.telefonoNegocio}
                      onChange={(e) => updateField('telefonoNegocio', e.target.value)}
                      placeholder={t.p17_phonePlaceholder}
                      className={`${inputBase} ${inputNormal}`}
                    />
                  </div>
                </div>

                {/* Dirección física del negocio en 2 líneas + Código postal */}
                <div className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-4 space-y-3.5">
                  <div className="flex items-center gap-2 text-slate-700">
                    <MapPin className="h-4 w-4 text-[#A21E7E]" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {t.p17_addressSection}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label htmlFor="direccionNegocioLinea1" className="block text-xs font-medium text-slate-500">
                        {t.p17_addressLine1}
                      </label>
                      <input
                        id="direccionNegocioLinea1"
                        type="text"
                        value={values.direccionNegocioLinea1}
                        onChange={(e) => updateField('direccionNegocioLinea1', e.target.value)}
                        placeholder={t.p17_addressLine1Placeholder}
                        className={`${inputBase} py-3 text-sm ${inputNormal}`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1 sm:col-span-2">
                        <label htmlFor="direccionNegocioLinea2" className="block text-xs font-medium text-slate-500">
                          {t.p17_addressLine2}
                        </label>
                        <input
                          id="direccionNegocioLinea2"
                          type="text"
                          value={values.direccionNegocioLinea2}
                          onChange={(e) => updateField('direccionNegocioLinea2', e.target.value)}
                          placeholder={t.p17_addressLine2Placeholder}
                          className={`${inputBase} py-3 text-sm ${inputNormal}`}
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="codigoPostalNegocio" className="block text-xs font-medium text-slate-500">
                          {t.p17_zip}
                        </label>
                        <input
                          id="codigoPostalNegocio"
                          type="text"
                          inputMode="numeric"
                          maxLength={12}
                          value={values.codigoPostalNegocio}
                          onChange={(e) => updateField('codigoPostalNegocio', e.target.value)}
                          placeholder={t.p17_zipPlaceholder}
                          className={`${inputBase} py-3 text-sm ${inputNormal}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Redes sociales */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-700">{t.p17_socialsTitle}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor="instagramUrl" className="block text-xs font-medium text-slate-500">
                        Instagram
                      </label>
                      <input
                        id="instagramUrl"
                        type="text"
                        value={values.instagramUrl}
                        onChange={(e) => updateField('instagramUrl', e.target.value)}
                        placeholder={t.p17_igPlaceholder}
                        className={`${inputBase} py-3 text-sm ${inputNormal}`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="facebookUrl" className="block text-xs font-medium text-slate-500">
                        Facebook
                      </label>
                      <input
                        id="facebookUrl"
                        type="text"
                        value={values.facebookUrl}
                        onChange={(e) => updateField('facebookUrl', e.target.value)}
                        placeholder={t.p17_fbPlaceholder}
                        className={`${inputBase} py-3 text-sm ${inputNormal}`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="tiktokUrl" className="block text-xs font-medium text-slate-500">
                        TikTok
                      </label>
                      <input
                        id="tiktokUrl"
                        type="text"
                        value={values.tiktokUrl}
                        onChange={(e) => updateField('tiktokUrl', e.target.value)}
                        placeholder={t.p17_ttPlaceholder}
                        className={`${inputBase} py-3 text-sm ${inputNormal}`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="otraRedSocial" className="block text-xs font-medium text-slate-500">
                        {t.p17_otherLabel}
                      </label>
                      <input
                        id="otraRedSocial"
                        type="text"
                        value={values.otraRedSocial}
                        onChange={(e) => updateField('otraRedSocial', e.target.value)}
                        placeholder={t.p17_otherPlaceholder}
                        className={`${inputBase} py-3 text-sm ${inputNormal}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* PASO 18: Último paso — Datos personales + Dirección de casa (opcional) + Cumpleaños */}
            {currentStep === 18 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-snug">
                    {t.p18_title}
                  </h2>
                  <p className="text-slate-500 text-sm">{t.p18_desc}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="nombre"
                      className="block text-xs font-semibold text-slate-500 uppercase tracking-wider"
                    >
                      {t.p18_name}
                    </label>
                    <input
                      id="nombre"
                      type="text"
                      value={values.nombre}
                      onChange={(e) => updateField('nombre', e.target.value)}
                      placeholder={t.p18_namePlaceholder}
                      className={`${inputBase} ${errors.nombre ? inputError : inputNormal}`}
                    />
                    {errors.nombre && <p className="text-rose-600 text-xs font-medium">{errors.nombre}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="correo"
                      className="block text-xs font-semibold text-slate-500 uppercase tracking-wider"
                    >
                      {t.p18_email}
                    </label>
                    <input
                      id="correo"
                      type="email"
                      value={values.correo}
                      onChange={(e) => updateField('correo', e.target.value)}
                      placeholder={t.p18_emailPlaceholder}
                      className={`${inputBase} ${errors.correo ? inputError : inputNormal}`}
                    />
                    {errors.correo && <p className="text-rose-600 text-xs font-medium">{errors.correo}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="whatsapp"
                      className="block text-xs font-semibold text-slate-500 uppercase tracking-wider"
                    >
                      {t.p18_whatsapp}
                    </label>
                    <input
                      id="whatsapp"
                      type="tel"
                      value={values.whatsapp}
                      onChange={(e) => updateField('whatsapp', e.target.value)}
                      placeholder={t.p18_whatsappPlaceholder}
                      className={`${inputBase} ${errors.whatsapp ? inputError : inputNormal}`}
                    />
                    {errors.whatsapp && (
                      <p className="text-rose-600 text-xs font-medium">{errors.whatsapp}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ciudad"
                      className="block text-xs font-semibold text-slate-500 uppercase tracking-wider"
                    >
                      {t.p18_city}
                    </label>
                    <input
                      id="ciudad"
                      type="text"
                      value={values.ciudad}
                      onChange={(e) => updateField('ciudad', e.target.value)}
                      placeholder={t.p18_cityPlaceholder}
                      className={`${inputBase} ${errors.ciudad ? inputError : inputNormal}`}
                    />
                    {errors.ciudad && <p className="text-rose-600 text-xs font-medium">{errors.ciudad}</p>}
                  </div>
                </div>

                {/* Dirección de casa (OPCIONAL — 2 líneas + Código postal, sin repetir ciudad) */}
                <div className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-4 space-y-3.5">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 text-slate-700">
                      <MapPin className="h-4 w-4 text-[#A21E7E]" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        {t.p18_homeAddressSection}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 pl-6">{t.p18_homeAddressHint}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label htmlFor="direccionCasaLinea1" className="block text-xs font-medium text-slate-500">
                        {t.p18_homeLine1}
                      </label>
                      <input
                        id="direccionCasaLinea1"
                        type="text"
                        value={values.direccionCasaLinea1}
                        onChange={(e) => updateField('direccionCasaLinea1', e.target.value)}
                        placeholder={t.p18_homeLine1Placeholder}
                        className={`${inputBase} py-3 text-sm ${inputNormal}`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1 sm:col-span-2">
                        <label htmlFor="direccionCasaLinea2" className="block text-xs font-medium text-slate-500">
                          {t.p18_homeLine2}
                        </label>
                        <input
                          id="direccionCasaLinea2"
                          type="text"
                          value={values.direccionCasaLinea2}
                          onChange={(e) => updateField('direccionCasaLinea2', e.target.value)}
                          placeholder={t.p18_homeLine2Placeholder}
                          className={`${inputBase} py-3 text-sm ${inputNormal}`}
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="codigoPostalCasa" className="block text-xs font-medium text-slate-500">
                          {t.p18_homeZip}
                        </label>
                        <input
                          id="codigoPostalCasa"
                          type="text"
                          inputMode="numeric"
                          maxLength={12}
                          value={values.codigoPostalCasa}
                          onChange={(e) => updateField('codigoPostalCasa', e.target.value)}
                          placeholder={t.p18_homeZipPlaceholder}
                          className={`${inputBase} py-3 text-sm ${inputNormal}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cumpleaños (solo mes y día) */}
                <div className="rounded-2xl bg-[#FDF8FC] border border-[#A21E7E]/15 p-4 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white border border-[#A21E7E]/15 text-[#A21E7E] shrink-0 mt-0.5">
                      <Cake className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        {t.p18_birthdayTitle}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{t.p18_birthdayHint}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor="cumpleanosMes" className="block text-xs font-medium text-slate-500">
                        {t.p18_birthdayMonth}
                      </label>
                      <select
                        id="cumpleanosMes"
                        value={values.cumpleanosMes}
                        onChange={(e) => updateField('cumpleanosMes', e.target.value)}
                        className={`${inputBase} py-3 text-sm ${errors.cumpleanos ? inputError : inputNormal}`}
                      >
                        <option value="">{t.p18_selectMonth}</option>
                        {months.map((m) => (
                          <option key={m.value} value={m.value}>
                            {m.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="cumpleanosDia" className="block text-xs font-medium text-slate-500">
                        {t.p18_birthdayDay}
                      </label>
                      <select
                        id="cumpleanosDia"
                        value={values.cumpleanosDia}
                        onChange={(e) => updateField('cumpleanosDia', e.target.value)}
                        className={`${inputBase} py-3 text-sm ${errors.cumpleanos ? inputError : inputNormal}`}
                      >
                        <option value="">{t.p18_selectDay}</option>
                        {Array.from({ length: maxDaysInMonth }, (_, idx) => {
                          const dayNum = String(idx + 1).padStart(2, '0');
                          return (
                            <option key={dayNum} value={dayNum}>
                              {idx + 1}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>
                  {errors.cumpleanos && (
                    <p className="text-rose-600 text-xs font-medium">{errors.cumpleanos}</p>
                  )}
                </div>

                {submitError && (
                  <p className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm font-medium">
                    {submitError}
                  </p>
                )}
              </div>
            )}

            {/* PASO 19: Pantalla de éxito + CTA directo de WhatsApp para enviar logo/fotos/textos */}
            {currentStep === 19 && (
              <div className="text-center space-y-6 py-4 sm:py-6">
                <div className="mx-auto w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="h-9 w-9 text-emerald-500" />
                </div>

                <div className="space-y-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    {t.p19_title}
                  </h1>
                  <p className="text-base text-slate-500 max-w-md mx-auto leading-relaxed">
                    {t.p19_desc.replace(
                      '{project}',
                      values.nombreEmpresaCliente.trim() || FORM_BRAND.name
                    )}
                  </p>
                </div>

                {availableMaterialItems.length > 0 && (
                  <div className="max-w-md mx-auto rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-5 text-left space-y-3">
                    <p className="text-sm font-semibold text-emerald-950">
                      {t.p19_materialsCardTitle}
                    </p>
                    <p className="text-xs text-emerald-800/90 leading-relaxed">
                      {t.p19_materialsCardDesc.replace(
                        '{items}',
                        availableMaterialItems.join(', ')
                      )}
                    </p>
                    <a
                      href={whatsappMaterialsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors shadow-xs"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.p19_whatsappBtn}
                    </a>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    {t.finishBtn}
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      </main>

      {/* Navegación inferior + barra de progreso */}
      {currentStep > 1 && currentStep < 19 && (
        <div
          className={`relative z-10 ${containerWidth} mx-auto w-full mt-5 sm:mt-6 space-y-4 transition-all duration-300`}
        >
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={prevStep}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 font-semibold hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer text-sm gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.backBtn}
            </button>

            {currentStep === 18 ? (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleSubmit()}
                className="inline-flex items-center justify-center px-7 py-3 rounded-xl text-white font-semibold shadow-[0_8px_20px_-6px_rgba(162,30,126,0.45)] hover:-translate-y-0.5 transition-all cursor-pointer text-sm gap-2 disabled:opacity-50"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #5B2D90 0%, #A21E7E 55%, #D81684 100%)',
                }}
              >
                {isSubmitting ? t.submittingBtn : t.submitBtn}
                <Check className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={nextStep}
                className="inline-flex items-center justify-center px-7 py-3 rounded-xl text-white font-semibold shadow-[0_8px_20px_-6px_rgba(162,30,126,0.45)] hover:-translate-y-0.5 transition-all cursor-pointer text-sm gap-2"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #5B2D90 0%, #A21E7E 55%, #D81684 100%)',
                }}
              >
                {t.nextBtn}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                backgroundImage: 'linear-gradient(135deg, #5B2D90 0%, #A21E7E 55%, #D81684 100%)',
              }}
            />
          </div>
        </div>
      )}

      {/* Pie de página */}
      <footer
        className={`relative z-10 ${containerWidth} mx-auto w-full text-center mt-8 sm:mt-10 text-xs text-slate-400 space-y-2`}
      >
        <p className="font-medium text-slate-500">
          {FORM_BRAND.name} © 2026. {t.footerRights}
        </p>
        <div className="flex justify-center">
          <a
            href={FORM_BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#A21E7E] transition-colors"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{FORM_BRAND.instagramHandle}</span>
          </a>
        </div>
      </footer>
    </div>
  );
};
