document.getElementById('userForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop page from refreshing
  
    const address = document.getElementById('address').value.toLowerCase().trim();
    let resultText = '';
  
    
    const ngoBranches = {
        'dehradun': 'ABC NGO, Rajpur Road, Dehradun',
        'haridwar': 'Hope Foundation, Haridwar',
        'nainital': 'Sunshine NGO, Mall Road, Nainital',
        'pauri': 'Helping Hands NGO, Pauri',
        'rudraprayag': 'Care Shelter, rudraprayag',
        'almora': 'Helping Hands NGO, almora',
        'chamoli': 'ashaa NGO, chamoli',
        'pithoragarh': 'namaste NGO, pithoragarh',
        'bageshwar': 'namaste NGO, bageshwar',
        'Tehri': 'namaste NGO, Tehri',
        'udham singh nagar': 'namaste NGO, udham singh nagar',
        'uttarkashi': 'namaste NGO, uttarkashi',
        'champawat': 'namaste NGO, champawat',
    
    
    
    };
  
    if (ngoBranches[address]) {
      resultText = "Nearest NGO Branch: " + ngoBranches[address];
    } else {
      resultText = "Sorry, no branch found in your area. We will contact you soon!";
    }
  
    document.getElementById('result').innerText = resultText;
  });