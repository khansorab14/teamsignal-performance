async function handleDownload(e: React.MouseEvent, url: string, filename: string) {
  e.preventDefault(); // Prevent the default Link behavior
    
    try {
        const response = await fetch(url);
        const blob = await response.blob();
        
        // Create a local URL for the binary data
        const blobUrl = window.URL.createObjectURL(blob);
        
        // Create a temporary hidden anchor element
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename; // This forces the "Save As"
        
        document.body.appendChild(link);
        link.click();
        
        // Cleanup
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
        console.error("Download failed:", error);
        // Fallback: just open in new tab if fetch fails
        window.open(url, '_blank');
    }
}

export default handleDownload