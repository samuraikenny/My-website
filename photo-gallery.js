// Photo Gallery JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const photoGallery = document.getElementById('photoGallery');

    // Month descriptions
    const monthDescriptions = {
        '2023-06': 'The beginning of the bond of friendship. I remember something happened between you guys and you said that they told you that they dont need you and didnt treat you properly and i made a promise that I will always be there and you can just msg or call me and also i said that even tho no one stays i will be there',
        '2023-07': 'Aunty ka birthday month and i remember how awakward my first conversation was as i was not familiar with such kind of situations and I remember that i sent a dark chocolate that time and how can i forget tuttu cafe with her paw sign on the menu and you gifted the sargeama karva and this was also the time when we were planning for colleges and you said you wanted to join that college in banaglore but ended up at MIT and we helped you in the online tests for the college and we also discussed that i should try travelling with bus instead of staying at the hostel. I was planning to gift omkar sensei a gift and you went to the store to get gifts and we ended up selecting the naruto key chain. Remember this stash of 10rs coins. Also we formed our premier team this month with and named it as tuttu esports. Also you shared about the farewell if i am not wrong u guys had and also shared a gift that you got from your friends and also the photo of cake. Let me also add the chole bhature pic you sent and i was feeling so hungry after seeing that and this was also the month when i come to know a little bit morr about tweety and tuttu.',
        '2023-08': 'During this time your college started and we all started playing games bgmi wagera. This was also the  month in which you went to a trip to prayagraj and all and also shared the photos of temples and mountains and i tried to make an edit out of it. also the month in which i was introduced a bit about psychology and helped in tests and assignments.',
        '2023-09': 'The time when my college started and i was kinda afraid that how it will go and everything and berry was born just after a week the month started and I remember when I got a text from you whle returning from the college that a new born is here and I was so happy then you said ki we should name her with the name of a food and I suggested berry, we used to call talk on calls while I was returning from college  and you made sure that phase went smoothly. Then comes 3rd week of september when i suddenly got a call from you and you were crying tbh i really had no idea what i shall do at that situation so i just made sure i listen to everything and make you feel better and after that i ended up crying too and then i remember you helped me with how to deal with such situation and what shall i do so i learned understand then the therpay sessions started and i remember how happily i was saying i made a friend and all like how lame i was . Then during the last week we were making book marks and thinking about quotes that will go  perfect with them. Then I remember I was watching TV nad having my lunch and we were discussing about the difference in cultures in states and you told me about lalbaughcha raja and and it was one of the biggest and famous bapa murtis in Maharashtra, then we discussed how a murti with dog theme will look and should be done, then you shared some pics of the pandals and murtis. I forgot to add one more thing the photo you shared of your batch.',
        '2023-10': 'October the month of festivals. I went to my mausi ka ghar and while i was coming back from the mela i got a call from you and you said that you had an accident i panicked and was furious at the scooty driver which i boughtbut was reassured a bit when you said nothing major happened but still hands me injuries tha and the day after i went to the mela again and did a video call to ask for which jhumka you want and you selected the two  pair of earrings and i got those then after that Navratri came and garba craze started and you used to send me the daily outfit photo and explained me how its celebrated and everything and i also remember one more thing the day you assembled the pulses and dal ka dabba properly in the pg and maybe i lost that pic :(. Also the month when i came to know about the stuffed animals name and yeah seems like i forgot their name and i am sorry for that. Berry started to grew a little by little and also have some funny pics of her.',
        '2023-11': 'November how can i forget this month the time when i came to know what actually happened and was pretty upset about it and from that point the bond became even strong. Then you told me how Diwali ka puja is done at your place and also sent me a pic of the bhandara food items and also uncle birthday came at 18th and there was a party too and you shared a pic in which aunty, you, honey and mausi were there i lost that pic probably. It was a great month I enjoyed learned about things and was happy.',
        '2023-12': 'A very special month indeed your birthday i remember how i planned the gifts what to send and not like i was enjoying selecting those gifts and you sent a kfc combo and seeing your reactions when you got it and this was also the month where i fucked up  so yeah and this was the time when the freindship fumbled a little but got back to track after that and by the month end things were kinds normal again and aunty uncle ka anniverary was also in the 25th.',
        '2024-01': 'Jnuary the month when your exams started and we used to watch series and talked about how the stuff happened and how it affected you, then republic day pe kya kya hota tha Pehle wo sab ka discussion then jalebi and samosa mila tha colony me and phir sayad se kisika party tha jisme you took tutu and also in this month the dog fest was there and tuttu was looking so cute.',
        '2024-02': 'The traditional thng happened in your college and the college functions and everything that happened and i was excited to hear about how everything went and what kinda things were happening and you also went to rehab centre to help and and there was the songs dance and all and also you got a mystery box for aunty and i also remeberd about the few psycholigcal theoris taht yo uexplain at that time but i cant recall it properly and two new members cookie and cake came during this month.',
        '2024-03': 'The month you got your Bachelors conovocation on the 9th or March.', 
        '2024-06': 'after a month and half we started to we talked again and you sent a birthday gift to  me  and i was happy when i recieved it.',
        '2024-07': 'The time where we started to talk again about random stuff we used to do and things were back the way they were before and this was the time when i came to knew about stewart too',
        '2024-08': 'The month in which you thought to stream again as by doing that we will be able to get participants for the gaming addiction research paper you were doing so we started to work on that and made all the things.',
        '2024-09': 'Stream was back again and we enjoyed it a lot, Ganesh chaturthi went well and good,  you shared the pics of modak and of pandals.',
        '2024-10': 'Another tough month for you and i was sad to see you to go through such kind of toxicity again and also kinda overwhelemd after listening how much toxicity was there. But at the end of the month we had tweety ka birthday so all good .',
        '2024-11': 'Diwali time again i remember calling the day before diwali and was excited to show you the fire crackers and then the next day diwali was celebrated over there and you were wearing a green saree in the morning and white saree with blue flowers on it and then i met aunty and everyone on vc and then during that diwali week we talked about a lot of random things about the trophies that were there and the trophy that uncle got for being the best batsman, then we talked about the tailor and all.',
        '2024-12': 'Well welcome to the best month of the year your birthday month and this time it was pretty bad as the train got delayed and everything and you were also upset bcz of that. But to make it a bit special I aksed honey about the flavours of the cake you like then ordered that so that you will be a bit happy and also planned to gift that webcam which you wanted from a very long time for streaming and as I lost the phone I also lost a few pics you shared and also this was a hectic month for you as there was exams too.',
        '2025-02': 'The month you had accident and i was pretty upset after hearing that and not even being there when it all happened.',
        '2025-05': 'The month in which i understood what is right and did what i should have done earlier and things were pretty tough for you too the way things were happening',
        '2025-06': 'We were back to like the old days again, we started to talk back like the old days and i was pretty happy,  then you told what was happening in the family and relatives part and i felt pretty bad after hearing all that and to that aunty was also unwell i was so upset and had just one question in my mind what did we dop wrong to always end up in such scenarios',
        '2025-07': 'The month with a lot of ups and downs.Aunty ka birthday came and you shared some pics of tweety, tuttu and cake and how happy tweety was during that time  You passed your exams and i was more than happy to hear that after I have seen how much you have went through in the past. i fumbled again bcz i tried to isolate myslef when things became hard again in my life which  was wrong and again made a mistake and am not a perfect human but i always try my best so please forgive me and sorry that I tried to make up by offering food which isnt appropriate and seems materiailistic',
    };

    // Sample photo data for each month (you can replace these with actual photos)
    const monthPhotos = {
        '2023-06': [
            { title: 'First Conversation', date: '2023-06-15', description: 'The beginning of our beautiful friendship' },
            { title: 'Promise Made', date: '2023-06-20', description: 'When I promised to always be there for you' }
        ],
        '2023-07': [
            { title: 'Aunty\'s Birthday', date: '2023-07-10', description: 'Dark chocolate and birthday celebrations' },
            { title: 'Tuttu Cafe', date: '2023-07-15', description: 'The cafe with paw signs on the menu' },
            { title: 'College Planning', date: '2023-07-25', description: 'Discussions about MIT and Bangalore' }
        ],
        '2023-08': [
            { title: 'College Started', date: '2023-08-01', description: 'Your college journey began' },
            { title: 'Ganesh Chaturthi', date: '2023-08-20', description: 'Lalbagicha ka raja discussions' },
            { title: 'Cultural Exchange', date: '2023-08-25', description: 'Learning about different traditions' }
        ],
        '2023-09': [
            { title: 'Berry Born', date: '2023-09-05', description: 'The month Berry came into our lives' },
            { title: 'College Started', date: '2023-09-10', description: 'My college journey began' },
            { title: 'Support Call', date: '2023-09-18', description: 'When you needed me and I was there' },
            { title: 'Therapy Sessions', date: '2023-09-25', description: 'Learning to understand and support' }
        ],
        '2023-10': [
            { title: 'Tweety\'s Birthday', date: '2023-10-05', description: 'Festival month and Tweety\'s special day' },
            { title: 'Accident Call', date: '2023-10-12', description: 'When you had the accident' },
            { title: 'Mela Shopping', date: '2023-10-15', description: 'Earrings from the mela' },
            { title: 'Navratri', date: '2023-10-20', description: 'Garba and daily outfit photos' },
            { title: 'PG Organization', date: '2023-10-28', description: 'Pulses and dal organization' }
        ],
        '2023-11': [
            { title: 'Truth Revealed', date: '2023-11-05', description: 'When I learned what really happened' },
            { title: 'Diwali Celebrations', date: '2023-11-12', description: 'Puri, chana, and puja at home' },
            { title: '10 Rs Coins', date: '2023-11-15', description: 'The special coin collection' },
            { title: 'Uncle\'s Birthday', date: '2023-11-18', description: '18th November celebrations' }
        ],
        '2023-12': [
            { title: 'Your Birthday', date: '2023-12-10', description: 'Special birthday planning and gifts' },
            { title: 'Gift Selection', date: '2023-12-12', description: 'Choosing the perfect birthday gifts' },
            { title: 'Friendship Test', date: '2023-12-20', description: 'When things got tough but we recovered' }
        ],
        '2024-01': [
            { title: 'Exam Season', date: '2024-01-05', description: 'Your exams started' },
            { title: 'Series Watching', date: '2024-01-15', description: 'Watching series together' },
            { title: 'Republic Day', date: '2024-01-26', description: 'Republic Day discussions' }
        ],
        '2024-02': [
            { title: 'College Traditions', date: '2024-02-10', description: 'Traditional events at your college' },
            { title: 'College Functions', date: '2024-02-20', description: 'Exciting college events' }
        ],
        '2024-03': [
            { title: 'Convocation', date: '2024-03-09', description: 'Your Bachelor\'s convocation day' },
            { title: 'Graduation Photos', date: '2024-03-09', description: 'Celebrating your achievement' }
        ],
        '2024-07': [
            { title: 'Gaming Return', date: '2024-07-10', description: 'Started playing games again' },
            { title: 'Conversations Back', date: '2024-07-20', description: 'Getting back to talking regularly' }
        ],
        '2024-08': [
            { title: 'Streaming Plans', date: '2024-08-15', description: 'Planning to start streaming again' },
            { title: 'Content Creation', date: '2024-08-25', description: 'Discussing streaming content' }
        ],
        '2024-09': [
            { title: 'Streaming Back', date: '2024-09-05', description: 'Streams are back and enjoyable' },
            { title: 'Ganesh Chaturthi', date: '2024-09-15', description: 'Modak and Ganpati Bapa photos' },
            { title: 'Festival Joy', date: '2024-09-20', description: 'Celebrating together virtually' }
        ],
        '2024-10': [
            { title: 'Tough Times', date: '2024-10-10', description: 'Supporting you through toxicity' },
            { title: 'Tweety\'s Birthday', date: '2024-10-25', description: 'Tweety\'s special day celebrations' }
        ],
        '2024-11': [
            { title: 'Diwali Prep', date: '2024-11-10', description: 'Call before Diwali' },
            { title: 'Fire Crackers', date: '2024-11-11', description: 'Showing you the celebrations' },
            { title: 'Green Saree', date: '2024-11-12', description: 'Morning Diwali celebrations' },
            { title: 'White Saree', date: '2024-11-12', description: 'Evening celebrations with blue flowers' },
            { title: 'Family Meeting', date: '2024-11-13', description: 'Meeting aunty and everyone on VC' },
            { title: 'Trophy Stories', date: '2024-11-15', description: 'Uncle\'s best batsman trophy' }
        ],
        '2024-12': [
            { title: 'Accident', date: '2024-12-05', description: 'When you had the accident' },
            { title: 'Recovery', date: '2024-12-15', description: 'Supporting your recovery' }
        ],
        '2025-05': [
            { title: 'Understanding', date: '2025-05-10', description: 'Realizing what was right' },
            { title: 'Support', date: '2025-05-20', description: 'Being there during tough times' }
        ],
        '2025-06': [
            { title: 'Old Days', date: '2025-06-05', description: 'Back to talking like old days' },
            { title: 'Family Matters', date: '2025-06-15', description: 'Discussing family and relatives' }
        ],
        '2025-07': [
            { title: 'Aunty\'s Birthday', date: '2025-07-10', description: 'Tweety, Tuttu, and cake photos' },
            { title: 'Exam Success', date: '2025-07-20', description: 'You passed your exams!' },
            { title: 'Apology', date: '2025-07-25', description: 'My sincere apologies for mistakes' }
        ]
    };

    // Initialize
    generatePhotoGallery();

    function generatePhotoGallery() {
        if (!photoGallery) return;

        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        photoGallery.innerHTML = '';

        // Generate photo sections for each month
        for (let year = 2023; year <= 2025; year++) {
            const startMonth = year === 2023 ? 5 : 0; // June for 2023, January for others
            const endMonth = year === 2025 ? 7 : 11; // August for 2025, December for others

            for (let month = startMonth; month <= endMonth; month++) {
                const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
                
                // Skip specific months that don't have descriptions
                if (
                    monthKey === '2024-04' ||
                    monthKey === '2024-05' ||
                    monthKey === '2025-01' ||
                    monthKey === '2025-03' ||
                    monthKey === '2025-04' ||
                    monthKey === '2025-08'
                ) {
                    continue;
                }
                
                const monthName = monthNames[month];
                const description = monthDescriptions[monthKey] || 'A month filled with our beautiful memories and friendship.';
                const photos = monthPhotos[monthKey] || [];

                const monthSection = document.createElement('div');
                monthSection.className = 'month-photo-section';
                
                                 // Special content for different months
                 let photoContent = ``;
        
                
                                 // Add images for specific months
                 if (monthKey === '2023-07') {
                     photoContent = `
                         <div style="text-align: center;">
                             <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/IMG-20230711-WA0011.jpg" alt="July 2023 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/IMG-20230712-WA0005.jpg" alt="July 2023 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/IMG_20230706_042840_901.jpg" alt="July 2023 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/IMG-20230713-WA0006.jpg" alt="July 2023 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/IMG-20230721-WA0001.jpg" alt="July 2023 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/IMG-20230721-WA0003.jpg" alt="July 2023 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/IMG-20230727-WA0005.jpg" alt="July 2023 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/IMG-20230728-WA0016.jpg" alt="July 2023 Memory 8" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/IMG-20230728-WA0017.jpg" alt="July 2023 Memory 9" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                             </div>
                         </div>
                     `;
                                   }
                  
                  // Add images for August 2023
                  if (monthKey === '2023-08') {
                      photoContent = `
                          <div style="text-align: center;">
                              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230831-WA0000.jpg" alt="August 2023 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230831-WA0001.jpg" alt="August 2023 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230831-WA0005.jpg" alt="August 2023 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230831-WA0006.jpg" alt="August 2023 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230831-WA0007.jpg" alt="August 2023 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230816-WA0004.jpg" alt="August 2023 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230816-WA0006.jpg" alt="August 2023 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230816-WA0003.jpg" alt="August 2023 Memory 8" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230815-WA0002.jpg" alt="August 2023 Memory 9" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230815-WA0003.jpg" alt="August 2023 Memory 10" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230815-WA0016.jpg" alt="August 2023 Memory 11" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230814-WA0007.jpg" alt="August 2023 Memory 12" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230814-WA0006.jpg" alt="August 2023 Memory 13" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230803-WA0009.jpg" alt="August 2023 Memory 14" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230803-WA0008.jpg" alt="August 2023 Memory 15" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230813-WA0015.jpg" alt="August 2023 Memory 16" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/august 2023/IMG-20230813-WA0014.jpg" alt="August 2023 Memory 17" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                              </div>
                          </div>
                      `;
                  }
                  
                  // Add images for September 2023
                  if (monthKey === '2023-09') {
                      photoContent = `
                          <div style="text-align: center;">
                              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230921-WA0013.jpg" alt="September 2023 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230910-WA0007.jpg" alt="September 2023 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230921-WA0011.jpg" alt="September 2023 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230910-WA0011.jpg" alt="September 2023 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230910-WA0015.jpg" alt="September 2023 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230915-WA0029.jpg" alt="September 2023 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230910-WA0013.jpg" alt="September 2023 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230918-WA0009.jpg" alt="September 2023 Memory 8" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230925-WA0032.jpg" alt="September 2023 Memory 9" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230925-WA0033.jpg" alt="September 2023 Memory 10" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230925-WA0031.jpg" alt="September 2023 Memory 11" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20231002-WA0008.jpg" alt="September 2023 Memory 12" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20230925-WA0040.jpg" alt="September 2023 Memory 13" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/sept 2023/IMG-20231002-WA0009.jpg" alt="September 2023 Memory 14" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                              </div>
                          </div>
                      `;
                  }
                  
                  // Add images for October 2023
                  if (monthKey === '2023-10') {
                      photoContent = `
                          <div style="text-align: center;">
                              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0014.jpg" alt="October 2023 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0024.jpg" alt="October 2023 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0023.jpg" alt="October 2023 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0025.jpg" alt="October 2023 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0034.jpg" alt="October 2023 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0029.jpg" alt="October 2023 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0031.jpg" alt="October 2023 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0028.jpg" alt="October 2023 Memory 8" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0040.jpg" alt="October 2023 Memory 9" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0044.jpg" alt="October 2023 Memory 10" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231010-WA0016.jpg" alt="October 2023 Memory 11" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231010-WA0015.jpg" alt="October 2023 Memory 12" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231011-WA0041.jpg" alt="October 2023 Memory 13" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231012-WA0001.jpg" alt="October 2023 Memory 14" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231012-WA0004.jpg" alt="October 2023 Memory 15" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231014-WA0077.jpg" alt="October 2023 Memory 16" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231019-WA0004.jpg" alt="October 2023 Memory 17" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231028-WA0002.jpg" alt="October 2023 Memory 18" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/oct 2023/IMG-20231031-WA0034.jpg" alt="October 2023 Memory 19" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                              </div>
                          </div>
                      `;
                  }
                  
                  // Add images for November 2023
                  if (monthKey === '2023-11') {
                      photoContent = `
                          <div style="text-align: center;">
                              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/novemeber 2023/IMG-20231103-WA0022.jpg" alt="November 2023 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/novemeber 2023/IMG-20231113-WA0003.jpg" alt="November 2023 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/novemeber 2023/IMG-20231119-WA0002.jpg" alt="November 2023 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/novemeber 2023/IMG-20231120-WA0002.jpg" alt="November 2023 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/novemeber 2023/IMG-20231114-WA0000.jpg" alt="November 2023 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/novemeber 2023/IMG-20231118-WA0004.jpg" alt="November 2023 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                              </div>
                          </div>
                      `;
                  }
                  
                  // Add images for January 2024
                  if (monthKey === '2024-01') {
                      photoContent = `
                          <div style="text-align: center;">
                              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/jan 2024/IMG-20240124-WA0004.jpg" alt="January 2024 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/jan 2024/IMG-20240113-WA0004.jpg" alt="January 2024 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/jan 2024/IMG-20240113-WA0003.jpg" alt="January 2024 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/jan 2024/IMG-20240126-WA0011.jpg" alt="January 2024 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/jan 2024/IMG-20240124-WA0005.jpg" alt="January 2024 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/jan 2024/IMG-20240113-WA0000.jpg" alt="January 2024 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/jan 2024/IMG-20240113-WA0006.jpg" alt="January 2024 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/jan 2024/IMG-20240128-WA0002.jpg" alt="January 2024 Memory 8" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                              </div>
                          </div>
                      `;
                  }
                  
                  if (monthKey === '2023-12') {
                      photoContent = `
                          <div style="text-align: center;">
                              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231201-WA0027.jpg" alt="December 2023 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231202-WA0032.jpg" alt="December 2023 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231220-WA0004.jpg" alt="December 2023 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231220-WA0007.jpg" alt="December 2023 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231213-WA0000.jpg" alt="December 2023 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231220-WA0011.jpg" alt="December 2023 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231220-WA0008.jpg" alt="December 2023 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231220-WA0010.jpg" alt="December 2023 Memory 8" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231212-WA0000.jpg" alt="December 2023 Memory 9" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                                  <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                      <img src="images/dec 2023/IMG-20231228-WA0003.jpg" alt="December 2023 Memory 10" style="width: 100%; height: auto; border-radius: 8px;">
                                  </div>
                              </div>
                          </div>
                      `;
                  }
                  
                  // Add videos for February 2024
                  if (monthKey === '2024-02') {
                      photoContent = `
                          <div style="text-align: center;">
                              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; max-width: 100%;">
                                  <div style="background: white; border-radius: 15px; padding: 1.5rem; box-shadow: 0 6px 20px rgba(0,0,0,0.15);">
                                      <video controls style="width: 100%; height: auto; border-radius: 12px; margin-bottom: 0.5rem;">
                                          <source src="images/feb 2024/VID-20240224-WA0000.mp4" type="video/mp4">
                                          Your browser does not support the video tag.
                                      </video>
                                      <p style="color: #f57f17; font-size: 0.9rem; margin: 0;">February 2024 Video 1</p>
                                  </div>
                                  <div style="background: white; border-radius: 15px; padding: 1.5rem; box-shadow: 0 6px 20px rgba(0,0,0,0.15);">
                                      <video controls style="width: 100%; height: auto; border-radius: 12px; margin-bottom: 0.5rem;">
                                          <source src="images/feb 2024/VID-20240128-WA0017.mp4" type="video/mp4">
                                          Your browser does not support the video tag.
                                      </video>
                                      <p style="color: #f57f17; font-size: 0.9rem; margin: 0;">February 2024 Video 2</p>
                                  </div>
                                  <div style="background: white; border-radius: 15px; padding: 1.5rem; box-shadow: 0 6px 20px rgba(0,0,0,0.15);">
                                      <video controls style="width: 100%; height: auto; border-radius: 12px; margin-bottom: 0.5rem;">
                                          <source src="images/feb 2024/VID-20240128-WA0000.mp4" type="video/mp4">
                                          Your browser does not support the video tag.
                                      </video>
                                      <p style="color: #f57f17; font-size: 0.9rem; margin: 0;">February 2024 Video 3</p>
                                  </div>
                                  <div style="background: white; border-radius: 15px; padding: 1.5rem; box-shadow: 0 6px 20px rgba(0,0,0,0.15);">
                                      <video controls style="width: 100%; height: auto; border-radius: 12px; margin-bottom: 0.5rem;">
                                          <source src="images/feb 2024/VID-20240204-WA0002.mp4" type="video/mp4">
                                          Your browser does not support the video tag.
                                      </video>
                                      <p style="color: #f57f17; font-size: 0.9rem; margin: 0;">February 2024 Video 4</p>
                                  </div>
                              </div>
                          </div>
                      `;
                  }
                  
                  // Special text-only layout for March 2024
                  if (monthKey === '2024-03') {
                      photoContent = `
                          <div style="text-align: center; padding: 2rem;">
                              <div style="background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%); border-radius: 20px; padding: 2.5rem; box-shadow: 0 8px 25px rgba(255, 193, 7, 0.2); border: 3px solid #ffb74d;">
                                  <h3 style="color: #e65100; font-size: 1.8rem; margin-bottom: 1rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.1);">🎓 Graduation Day</h3>
                                  <p style="color: #6d4c41; font-size: 1.2rem; line-height: 1.6; margin-bottom: 1rem; font-weight: 500;">A momentous achievement - your Bachelor's convocation on March 9th, 2024</p>
                              </div>
                          </div>
                      `;
                  }
                 
                                                                                                        // Add the special painting for June 2023
                 if (monthKey === '2023-06') {
                     photoContent = `
                         <div style="text-align: center;">
                             <div style="background: white; border-radius: 15px; padding: 1.5rem; margin-bottom: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                                                <img src="images/june-2023-friendship.jpg" alt="Friendship Painting" style="max-width: 35%; height: auto; border-radius: 10px; margin-bottom: 1rem;">
                                 <h3 style="color: #f57f17; margin-bottom: 0.5rem;"> Friendship Begins</h3>
                                 <p style="color: #6d4c41; font-size: 0.9rem; margin-bottom: 0.5rem;">June 2023 - The beginning of a beautiful bond </p>
                                
                             </div>
                         </div>
                     `;
                 }
                 
                 // Add images for June 2024
                 if (monthKey === '2024-06') {
                     photoContent = `
                         <div style="text-align: center;">
                             <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240725-WA0007.jpg" alt="June 2024 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240725-WA0008.jpg" alt="June 2024 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240729-WA0000.jpg" alt="June 2024 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240808-WA0005.jpg" alt="June 2024 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240702-WA0001.jpg" alt="June 2024 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240719-WA0014.jpg" alt="June 2024 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240729-WA0001.jpg" alt="June 2024 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240729-WA0002.jpg" alt="June 2024 Memory 8" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240727-WA0013.jpg" alt="June 2024 Memory 9" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240716-WA0000.jpg" alt="June 2024 Memory 10" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2024/IMG-20240716-WA0003.jpg" alt="June 2024 Memory 11" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                             </div>
                         </div>
                     `;
                 }
                 
                 // Add images for July 2024
                 if (monthKey === '2024-07') {
                     photoContent = `
                         <div style="text-align: center;">
                             <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2024/IMG-20240815-WA0010.jpg" alt="July 2024 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2024/IMG-20240828-WA0006.jpg" alt="July 2024 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2024/IMG-20240819-WA0006.jpg" alt="July 2024 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2024/IMG-20240819-WA0005.jpg" alt="July 2024 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2024/IMG-20240828-WA0003.jpg" alt="July 2024 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2024/IMG-20240816-WA0004.jpg" alt="July 2024 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2024/IMG-20240824-WA0004.jpg" alt="July 2024 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2024/IMG-20240816-WA0003.jpg" alt="July 2024 Memory 8" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                             </div>
                         </div>
                     `;
                 }
                 
                 // Add images for August 2024
                 if (monthKey === '2024-08') {
                     photoContent = `
                         <div style="text-align: center;">
                             <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/august 2024/IMG-20240830-WA0010.jpg" alt="August 2024 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/august 2024/IMG-20240830-WA0009.jpg" alt="August 2024 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/august 2024/IMG-20240830-WA0012.jpg" alt="August 2024 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/august 2024/IMG-20240830-WA0011.jpg" alt="August 2024 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/august 2024/IMG-20240830-WA0013.jpg" alt="August 2024 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/august 2024/IMG-20240829-WA0003.jpg" alt="August 2024 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                             </div>
                         </div>
                     `;
                 }
                 
                 // Add images for September 2024
                 if (monthKey === '2024-09') {
                     photoContent = `
                         <div style="text-align: center;">
                             <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/september 2024/IMG-20240914-WA0001.jpg" alt="September 2024 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/september 2024/IMG-20240914-WA0000.jpg" alt="September 2024 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/september 2024/IMG-20240914-WA0005.jpg" alt="September 2024 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/september 2024/IMG-20240914-WA0006.jpg" alt="September 2024 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/september 2024/IMG-20240914-WA0007.jpg" alt="September 2024 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/september 2024/IMG-20240914-WA0002.jpg" alt="September 2024 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/september 2024/IMG-20240907-WA0012.jpg" alt="September 2024 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <video controls style="width: 100%; height: auto; border-radius: 8px;">
                                         <source src="images/september 2024/VID20240831223545.mp4" type="video/mp4">
                                         Your browser does not support the video tag.
                                     </video>
                                 </div>
                             </div>
                         </div>
                     `;
                 }
                 
                 // Add images for November 2024
                 if (monthKey === '2024-11') {
                     photoContent = `
                         <div style="text-align: center;">
                             <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241104-WA0004.jpg" alt="November 2024 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241104-WA0003.jpg" alt="November 2024 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241104-WA0001.jpg" alt="November 2024 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241104-WA0010.jpg" alt="November 2024 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241104-WA0006.jpg" alt="November 2024 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241104-WA0014.jpg" alt="November 2024 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241031-WA0020.jpg" alt="November 2024 Memory 7" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241031-WA0019.jpg" alt="November 2024 Memory 8" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241031-WA0021.jpg" alt="November 2024 Memory 9" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241031-WA0018.jpg" alt="November 2024 Memory 10" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241104-WA0012.jpg" alt="November 2024 Memory 11" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/november 2024/IMG-20241031-WA0022.jpg" alt="November 2024 Memory 12" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                             </div>
                         </div>
                     `;
                 }
                 
                 // Add images for June 2025
                 if (monthKey === '2025-06') {
                     photoContent = `
                         <div style="text-align: center;">
                             <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2025/IMG-20250609-WA0052.jpg" alt="June 2025 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2025/IMG-20250626-WA0016.jpg" alt="June 2025 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2025/IMG-20250701-WA0004.jpg" alt="June 2025 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2025/IMG-20250624-WA0017.jpg" alt="June 2025 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/june 2025/IMG-20250701-WA0005.jpg" alt="June 2025 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                             </div>
                         </div>
                     `;
                 }
                 
                 // Add images for July 2025
                 if (monthKey === '2025-07') {
                     photoContent = `
                         <div style="text-align: center;">
                             <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 100%;">
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2025/IMG-20250703-WA0009.jpg" alt="July 2025 Memory 1" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2025/IMG-20250703-WA0011.jpg" alt="July 2025 Memory 2" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2025/IMG-20250703-WA0001.jpg" alt="July 2025 Memory 3" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2025/IMG-20250703-WA0005.jpg" alt="July 2025 Memory 4" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2025/IMG-20250703-WA0007.jpg" alt="July 2025 Memory 5" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                                 <div style="background: white; border-radius: 10px; padding: 1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                                     <img src="images/july 2025/IMG-20250703-WA0003.jpg" alt="July 2025 Memory 6" style="width: 100%; height: auto; border-radius: 8px;">
                                 </div>
                             </div>
                         </div>
                     `;
                 }
                 
                 // Text-only layout for October 2024
                 if (monthKey === '2024-10') {
                     photoContent = `
                         <div style="text-align: center; padding: 2rem;">
                             <div style="background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%); border-radius: 20px; padding: 2.5rem; box-shadow: 0 8px 25px rgba(255, 193, 7, 0.2); border: 3px solid #ffb74d;">
                                 <h3 style="color: #e65100; font-size: 1.8rem; margin-bottom: 1rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.1);">💪 Supporting Through Tough Times</h3>
                                 <p style="color: #6d4c41; font-size: 1.2rem; line-height: 1.6; margin-bottom: 1rem; font-weight: 500;">Another challenging month where I witnessed you go through toxicity again. It was heartbreaking to see you endure such difficulties, and I felt overwhelmed hearing about the extent of the toxicity you faced.</p>
                                 <p style="color: #6d4c41; font-size: 1.1rem; line-height: 1.6; font-weight: 500;">But there was a bright spot - Tweety's birthday at the end of the month brought some joy and celebration to lift our spirits.</p>
                             </div>
                         </div>
                     `;
                 }
                 
                 // Text-only layout for December 2024
                 if (monthKey === '2024-12') {
                     photoContent = ``;
                 }
                 
                 // Text-only layout for February 2025
                 if (monthKey === '2025-02') {
                     photoContent = ``;
                 }
                 
                 // Text-only layout for May 2025
                 if (monthKey === '2025-05') {
                     photoContent = ``;
                 }
                
                // Conditionally show/hide photo space based on month
                let photoSpaceHTML = '';
                if (monthKey !== '2024-12' && monthKey !== '2025-05' && monthKey !== '2025-02') {
                    photoSpaceHTML = `
                        <div class="photo-space">
                            ${photoContent}
                        </div>
                    `;
                }
                
                monthSection.innerHTML = `
                    <div class="month-header">
                        <h2 class="month-title">
                            ${monthName} ${year}
                        </h2>
                        <p class="month-description">${description}</p>
                    </div>
                    ${photoSpaceHTML}
                `;

                photoGallery.appendChild(monthSection);
            }
        }
    }



    console.log('Photo Gallery loaded successfully! 📸💝');
}); 