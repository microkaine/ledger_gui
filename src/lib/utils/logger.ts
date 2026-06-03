export default (function () {

    function log(str: string) {
        console.log(`[LOG] ${str}`)
    }

    function error(str: string) {
        console.log(`[ERROR] ${str}`)
    }

    return {
        log,
        error,
    }

})()