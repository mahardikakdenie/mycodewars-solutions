function convert(s, numRows) {
    // Edge case: if only 1 row, return original string
    if (numRows === 1) {
        return s;
    }
    
    // Create array to hold characters for each row
    const rows = new Array(numRows).fill('');
    
    let currentRow = 0;
    let goingDown = false;
    
    // Iterate through each character in the string
    for (let i = 0; i < s.length; i++) {
        // Add current character to the current row
        rows[currentRow] += s[i];
        
        // Change direction when we hit the top or bottom row
        if (currentRow === 0 || currentRow === numRows - 1) {
            goingDown = !goingDown;
        }
        
        // Move to next row based on direction
        currentRow += goingDown ? 1 : -1;
    }
    
    // Join all rows together
    return rows.join('');
}

console.log(convert("PAYPALISHIRING", 3));
