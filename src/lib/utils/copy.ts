export async function copy(text: string | undefined) {
    try {
        await navigator.clipboard.writeText(text || '')
        console.log('Copied to clipboard:', text)
    } catch (e) {
        console.error('Failed to copy to clipboard', e)
    }
}