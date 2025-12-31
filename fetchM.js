module.exports = async (url) => {
    let result = { data: [], isLoading: true, error: null };
    try {
        const response = await fetch(url);
        result.data = await response.json();
    }
    catch (err) {
        result.error = err.message;
    }
    finally {
        result.isLoading = false;
    }

    return result;
}