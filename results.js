document.addEventListener('DOMContentLoaded', () => {
    // Select all citation links within the chat body
    const citations = document.querySelectorAll('.citation');
    // Select all source containers in the right column
    const sourceChunks = document.querySelectorAll('.source-chunk');

    citations.forEach(citation => {
        citation.addEventListener('click', (e) => {
            e.preventDefault(); // Stop the default anchor jump
            
            // Get the ID of the source chunk (e.g., "source-1")
            const targetId = citation.getAttribute('href').substring(1);
            const targetChunk = document.getElementById(targetId);

            // 1. Remove 'is-active' class from ALL chunks (reset view)
            sourceChunks.forEach(chunk => {
                // Reset to default gray styles
                chunk.classList.remove('is-active', 'border-violet-500', 'bg-violet-50');
                chunk.classList.add('border-gray-300', 'bg-white'); 
            });

            if (targetChunk) {
                // 2. Add 'is-active' class and specific highlight colors to the targeted chunk
                targetChunk.classList.add('is-active', 'border-violet-500', 'bg-violet-50');
                targetChunk.classList.remove('border-gray-300', 'bg-white');
                
                // 3. Scroll the source list to show the highlighted chunk clearly
                targetChunk.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });
});