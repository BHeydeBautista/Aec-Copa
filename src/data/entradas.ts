import type { TipoEntrada, TipoEntradaId } from "@/types";

export const CUPO_PILETA_TOTAL = 40;
/**
 * Límite compartido de pileta. En false se aceptan inscripciones sin tope.
 * Para volver a limitar: true acá y LIMITAR_CUPO_PILETA = true en docs/google-apps-script.gs.
 */
export const LIMITAR_CUPO_PILETA = false;
const cupoPileta = LIMITAR_CUPO_PILETA
	? ({ etiqueta: "Cupo limitado", cupo: { total: CUPO_PILETA_TOTAL } } as const)
	: {};

export const tiposEntrada: TipoEntrada[] = [
	{
		id: "pileta-general",
		zona: "pileta",
		nombre: "Pileta General",
		descripcion: "Participación en la clínica dentro del agua.",
		precio: 20000,
		...cupoPileta,
		beneficios: ["Clínica completa en pileta", "Corrección técnica", "Acceso a tribuna"],
		maxCantidad: 1,
	},
	{
		id: "pileta-challenger",
		zona: "pileta",
		nombre: "Pileta Challenger",
		descripcion: "Precio especial para nadadores inscriptos en la Copa Challenger.",
		observacion: "Nadador de la Copa Challenger: queda a observación de la organización.",
		precio: 15000,
		...cupoPileta,
		destacado: true,
		beneficios: ["Clínica completa en pileta", "Precio preferencial", "Acceso a tribuna"],
		maxCantidad: 1,
	},
	{
		id: "tribuna-general",
		zona: "tribuna",
		nombre: "Tribuna General",
		descripcion: "Mirá la clínica desde la tribuna.",
		precio: 7000,
		beneficios: ["Acceso a tribuna", "Charla técnica"],
		maxCantidad: 10,
	},
	{
		id: "tribuna-challenger",
		zona: "tribuna",
		nombre: "Tribuna Challenger / Socios AEC",
		descripcion: "Para nadadores de la Copa Challenger y socios del club.",
		precio: 5000,
		etiqueta: "Socios",
		beneficios: ["Acceso a tribuna", "Charla técnica", "Precio socio"],
		maxCantidad: 10,
		requiereAcreditacion: true,
	},
];

export function obtenerTipoEntrada(id: string | null | undefined): TipoEntrada | undefined {
	return tiposEntrada.find((t) => t.id === id);
}

export function esTipoEntradaId(id: string | null | undefined): id is TipoEntradaId {
	return tiposEntrada.some((t) => t.id === id);
}
