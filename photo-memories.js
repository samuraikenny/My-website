// Photo Memories Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const monthsGrid = document.getElementById('monthsGrid');

    // Month descriptions for our 2.5 years of friendship
    const monthDescriptions = {
        '2023-06': 'The beginning of the bond of friendship. I remember something happened between you guys and you said that they told you that they dont need you and didnt treat you properly and i made a promise that I will always be there and you can just msg or call me and also i said that even tho no one stays i will be there',
        '2023-07': 'Aunty ka birthday month and i remember how awakward my first conversation was as i was not familiar with such kind of situations and I remember that i sent a dark chocolate that time and how can i forget tuttu cafe with her paw sign on the menu and you gifted the sargeama karva and this was also the time when we were planning for colleges and you said you wanted to join that college in banaglore but ended up at MIT and we helped you in the online tests for the college and we also discussed that i should try travelling with bus instead of staying at the hostel.',
        '2023-08': 'During this time your college started and we all started playing games and all then ganesh chaturthi came close and while watching TV we discussed the difference about cultures and then i came to know about lalbagicha ka raja and you sent the video of how the murties goes and about the crowd then we discussed about what if bapa was sculptured in the theme of dog  and what will it look like.',
        '2023-09': 'The time when my college started and i was kinda afraid that how it will go and everything and also the month berry was born and i was so happy to see and name her and we used to call talk on  calls and all and you made sure that phase went smoothly. Then comes 3rd week of september when i suddenly got a call from you and you were crying tbh i really had no idea what i shall do at that situation so i just made sure i listen to everything and make you feel better and after that i ended up crying too and then i remember you helped me with how to deal with  such situation and what shall i do so i learned understand then the therpay sessions started and i remember how happily i was saying i made a friend and all like how lame i was .',
        '2023-10': 'October the month of festivals and tweety ka birthday. i went to my mausi ka ghar and while i was coming back from the mela i got a call from you ajd you said that you had an accident i panicked and was furious at the scooty driver but was reaasured a bit when you said nothing major happened but still hands me injuires tha and the day after i went to the mela again where from where i biought those two pair of earrings then came navratri and garba craze started and you used to send me the daily outfit photo and explained me how its celebrated and everything and i also remember one more thing the day you assembled the pulses and dal ka dabba properly in the pg and was happy i had that pic too maybe if i am correct .',
        '2023-11': 'November how can i forget this month the time when i came to know what actually happened and was pretty upset about it and from that point the bond became even strong then you told me how diwali is celebrated at your home and puja hota hai and also sent me a pic of puri, chana and i remember this food items only and also sent me a pic of 10 rs wala coins and how did i forget uncle ka birthday at 18th ',
        '2023-12': 'A very special month indeed your birthday i remember how i planned the gifts what to send and not like i was enjoying selecting those gifts and seeing your reactions when you got it and this was also the month where i fucked up  so yeah and this was the time when the freindship fumbled a little but got back to track after that and by the month end things were kinds normal again .',
        '2024-01': 'January the month when your exams started and we used to watch series and talked about how the stuff happened and how it affected you, then republic day pe kya kya hua wo sab ka discussion.',
        '2024-02': 'The traditional thng happened in your college and the college functions and everything that happened and i was excited to hear about how everything went and what kinda things were happening ',
        '2024-03': 'The month you got your Bachelors conovocation.',
        '2024-07': 'The time where we started to play games and talk again.',
        '2024-08': 'The month we planned ki lets start streaming wagera again .',
        '2024-09': 'Stream was back again and we enjoyed it a lot, Ganesh chaturthi went well and good you shared the pics od modak and ganpati bapa',
        '2024-10': 'Another tough month for you and i was sad to see you to go through such kind of toxicity again and also kinda overwhelemd after listening how much toxicity was there. But at the end of the month we had tweety ka birthday so all good .',
        '2024-11': 'Diwali time again i remember calling the day before diwali and was excirted to show you the fire crackers and then the next day diwali was celebrated over there and you were wearing a green saree in the morning and white saree with blue flowers on it and then i met aunty and everyone on vc and then during that diwali week we talked about a lot of random things about the trophies that were there and the trophy that uncle got for being the best batsman, then we talked about the tailor and all.',
        '2024-12': 'The month you had accident and i was pretty upset after hearing that and not even being there when it all happened .',
        '2025-05': 'The month in which i understood what is right and did what i should have done earlier and things were pretty tough for you too the way things were happening',
        '2025-06': 'We were back to like the old days again and aunty ka birthday month bhi',
        '2025-07': 'The month with a lot of ups and downs. You passed your exams and i was more than happy to hear that after I have seen how much you have went through in the past. i fumbled again bcz i tried to isolate myslef when things became hard again in my life which  was wrong and again made a mistake and am not a perfect human but i always try my best so please forgive me and sorry that I tried to make up by offering food which isnt appropriate and seems materiailistic',
        
    };

    // Initialize
    generateMonths();

    // Generate months from July 2023 to August 2025
    function generateMonths() {
        if (!monthsGrid) return;

        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        monthsGrid.innerHTML = '';

        // Generate months from June 2023 to August 2025
        for (let year = 2023; year <= 2025; year++) {
            const startMonth = year === 2023 ? 5 : 0; // June for 2023, January for others
            const endMonth = year === 2025 ? 7 : 11; // August for 2025, December for others

            for (let month = startMonth; month <= endMonth; month++) {
                const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
                
                // Skip specific months
                if (
                    monthKey === '2024-04' ||
                    monthKey === '2025-01' ||
                    monthKey === '2025-02' ||
                    monthKey === '2025-03' ||
                    monthKey === '2025-04' ||
                    monthKey === '2025-08'
                ) {
                    continue;
                }
                
                const monthName = monthNames[month];
                const description = monthDescriptions[monthKey] || 'A month filled with our beautiful memories and friendship.';

                const monthCard = document.createElement('div');
                monthCard.className = 'month-card';
                monthCard.innerHTML = `
                    <div class="month-header">
                        <h3 class="month-title">${monthName} ${year}</h3>
                    </div>
                    <div class="month-description-preview">
                        ${description.substring(0, 100)}${description.length > 100 ? '...' : ''}
                    </div>
                `;

                // Add click event for month selection
                monthCard.addEventListener('click', () => {
                    selectMonth(monthKey, `${monthName} ${year}`);
                });

                monthsGrid.appendChild(monthCard);
            }
        }
    }

    function selectMonth(monthKey, monthDisplayName) {
        // For now, just show an alert with the month description
        const description = monthDescriptions[monthKey] || 'A month filled with our beautiful memories and friendship.';
        alert(`${monthDisplayName}\n\n${description}`);
    }

    // Add some sample memories for demonstration
    if (localStorage.getItem('memories') === null) {
        const sampleMemories = [
            {
                id: 1,
                date: '2024-12-15',
                title: 'Our First Coffee Date',
                description: 'The day we had our first coffee together. You looked so beautiful in the morning light! ☕💕',
                photos: [],
                timestamp: new Date('2024-12-15').toISOString()
            },
            {
                id: 2,
                date: '2024-12-10',
                title: 'Movie Night Together',
                description: 'We watched that amazing movie and shared popcorn. Your laugh is the best sound in the world! 🎬🍿',
                photos: [],
                timestamp: new Date('2024-12-10').toISOString()
            },
            {
                id: 3,
                date: '2024-12-05',
                title: 'Surprise Birthday Party',
                description: 'The look on your face when you saw the surprise party was priceless! You deserve all the happiness! 🎉🎂',
                photos: [],
                timestamp: new Date('2024-12-05').toISOString()
            }
        ];
        localStorage.setItem('memories', JSON.stringify(sampleMemories));
    }

    console.log('Photo Memories page loaded successfully! 📸💝');
}); 