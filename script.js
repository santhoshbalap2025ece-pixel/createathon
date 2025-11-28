document.getElementById('contestForm').addEventListener('submit', function(event) {
    event.preventDefault(); 

    document.querySelectorAll('.error').forEach(el => el.textContent = '');
    document.getElementById('submitMessage').classList.add('hidden');

    let isValid = true;

   
    const name = document.getElementById('name').value;
    if (name.trim() === '') {
        document.getElementById('nameError').textContent = 'Name is required.';
        isValid = false;
    }

    const language = document.getElementById('language').value;
    if (language === '') {
        document.getElementById('languageError').textContent = 'Please select a language.';
        isValid = false;
    }

    const experience = document.querySelector('input[name="experience"]:checked');
    if (!experience) {
        document.getElementById('experienceError').textContent = 'Please select an experience level.';
        isValid = false;
    }

    if (isValid) {
        console.log('Form submitted successfully:', {
            name: name,
            language: language,
            experience: experience.value
        });
        
        document.getElementById('submitMessage').textContent = 'Entry submitted successfully! Good luck in the battle.';
        document.getElementById('submitMessage').classList.remove('hidden');
        this.reset();
    }
});