export const formatCents = (amount: number) => {
        let result
        if (amount == 0) {
            return '0'
        }

        if (amount % 100 != 0) {
            result = Math.trunc(amount / 100) + 
            "." + 
            amount.toString()
                .slice(amount.toString().length - 2, 
                amount.toString().length)
        } else {
            result = Math.trunc(amount / 100)
        }

        return result.toString()
    }