import type { ConfiguracionPago } from "@/types";

/** Cuenta de la Subcomisión de Natación Máster AEC para el pago de la clínica. */
export const configuracionPago: ConfiguracionPago = {
	transferencia: {
		titular: "Hugo Ariel Gieco y otros",
		banco: "Naranja X",
		alias: "NatacionMaster.AEC",
		cbu: "4530000800019055475088",
		cuenta: "1905547508",
		nota:
			"Es una cuenta con varios titulares: según tu banco o billetera puede aparecer como Antonella Florencia Benitez, Hugo Ariel Gieco, Josefina Martin o Andrea Agustina Sanchez Schroeder. Si el alias y el CBU coinciden, transferí tranquilo.",
	},
	linkMercadoPago: null,
	metodos: [
		{
			id: "transferencia",
			nombre: "Transferencia",
			descripcion: "Transferí al alias del club y subí el comprobante.",
			habilitado: true,
		},
		{
			id: "mercadopago",
			nombre: "Mercado Pago",
			descripcion: "Pagá con el link y subí el comprobante.",
			habilitado: false, // se habilita al cargar linkMercadoPago
		},
	],
	comprobanteMaxMb: 4,
	comprobanteFormatos: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
};

export const pagoConfigurado = configuracionPago.transferencia.alias !== "COMPLETAR";

export const metodosHabilitados = configuracionPago.metodos.filter(
	(m) => m.habilitado || (m.id === "mercadopago" && configuracionPago.linkMercadoPago),
);
