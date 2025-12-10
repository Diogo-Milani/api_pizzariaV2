import db from '../db/db.js';

export const findAll = async (minValor, maxValor, nome, idProduto) => {
    //1. Define a consta SQL base
    let sql = 'SELECT * FROM produto';
    //2. Cria um array para as condições WHERE
    const conditions = [];
    //3. Cria um array para os valores (para prevenir SQL Injection)
    const values = [];
    //4. Adiciona as condições dinamicamente
    //Adicionamos o filtro de menor valor
    if (minValor) {
        conditions.push('valor >= ?');
        values.push(minValor);
    }
    //Adicionamos o filtro de maior valor
    if (maxValor) {
        conditions.push('valor <= ?');
        values.push(maxValor);
    }
    //Adicionamos o filtro buscar por id
    if (idProduto) {
        conditions.push('idProduto = ?');
        values.push(idProduto);
    }
    //Adicionamos o filtro de nome
    if (nome) {
        conditions.push('LOWER(nome) LIKE ?');
        values.push(`%${nome.toLowerCase()}%`);
    }

    //5. Se houver condições, anexa elas á consulta SQL
    if (conditions.length > 0) {
        sql += ' WHERE ' + conditions.join(' AND ');
    }
    //6. Executa a consulta final
    const [rows] = await db.query(sql, values);
    return rows
}

export const create = async (produtoData) => {

    const newProduto = produtoData

    await db.query('INSERT INTO produto SET ?', newProduto);
    return newProduto
};

export const update = async (idProduto, produtoData) => {
    const [result] = await db.query('UPDATE produto SET ? WHERE idProduto = ?', [produtoData, idProduto]);
    return result.affectedRows > 0;
};

export const remove = async (idProduto) => {
    const [result] = await db.query('DELETE FROM produto WHERE idProduto = ?', [idProduto]);
    return result.affectedRows > 0;
};
