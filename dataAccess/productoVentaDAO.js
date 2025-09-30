const { ProductoVenta } = require('../models');

class productoVentaDAO {
    constructor() {}

    async crearProductoVenta(idventa, idproducto, cantidadvendida, subtotal, precioVenta) {
        try {
            const productoVenta = await ProductoVenta.create({ 
                idventa,
                idproducto,
                cantidadvendida,
                subtotal,
                precioVenta
            });
            return productoVenta;
        } catch (error) {
            throw error;
        }
    }

    async obtenerProductoVentas() {
        try {
            const productoVentas = await ProductoVenta.findAll();
            return productoVentas;
        } catch (error) {
            throw error;
        }
    }

    async obtenerProductoVentaPorId(id) {
        try {
            const productoVenta = await ProductoVenta.findByPk(id);
            return productoVenta;
        } catch (error) {
            throw error;
        }
    }

    async actualizarProductoVenta(id, idventa, idproducto, cantidadvendida, subtotal, precioVenta) {
        try {
            await ProductoVenta.update(
                { idventa, idproducto, cantidadvendida, subtotal, precioVenta }, 
                { where: { id } }
            );
            const productoVentaActualizada = await ProductoVenta.findByPk(id);
            return productoVentaActualizada;
        } catch (error) {
            throw error;
        }
    }

    async eliminarProductoVenta(id) {
        try {
            const productoVenta = await ProductoVenta.findByPk(id);
            if (!productoVenta) {
                throw new Error('ProductoVenta no encontrada');
            }
            await productoVenta.destroy();
            return 'ProductoVenta eliminada con éxito';
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new productoVentaDAO();