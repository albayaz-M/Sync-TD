const clearAllThreats = (cells) => {
    let deletedCount = 0;

    cells.forEach(cell => {
        if (!cell.data || !Array.isArray(cell.data.threats)) {
            return;
        }

        deletedCount += cell.data.threats.length;
        cell.data.threats = [];
        cell.data.hasOpenThreats = false;
    });

    return deletedCount;
};

export default clearAllThreats;
