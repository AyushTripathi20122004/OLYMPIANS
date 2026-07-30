// smooth scrolling
// Initialize Lenis
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);



// intro and navbar animation start here

const logo=document.querySelector('.Logo');
// make logo text an array of characters
const logoText = [...'Olympians'];

logoText.forEach((elem) => {
  logo.innerHTML+=`<div class='LogoChar hidden'>${elem}</div>`
});

const navTl=gsap.timeline()
navTl.from('nav',{
  scale:1.2,
  ease:'power.in',
  filter:'blur(10px)'
},'start')

navTl.from('.Navlinks a',{
  x:-100,
  stagger:0.1,
  filter:'blur(10px)',
  ease:'power.in',
  duration:0.25
},'start')

navTl.to('.LogoChar',{
  color:'#E4B400',
  rotateX:360,
  stagger:0.1,
  duration:0.8,
  ease:'power.in',
  display:'block'
},'start')



navTl.to(".LoginBtn", {
  keyframes: [
    { x: 50, duration: 1 },
    { x: -50, duration: 1 },
    { y: -50, duration: 1 },
    { y: 50, duration: 1 },
    { x: 0, y: 0, duration: 1 },
  ],
  repeat: -1,
  ease: "none",
},'start');

navTl.from('.intro',{
  scale:1.5
},'start')

navTl.from('.introLeftText',{
  x:400,
  scale:0,
  filter:'blur(10px)'
},">")


navTl.from('.Intro-Left-text',{
  x:-400,
  scale:0,
  filter:'blur(10px)'
},">")

navTl.from('.Intro-Left-text h1,.Intro-Left-text p',{
  x:-400,
  scale:0,
  filter:'blur(10px)',
  stagger:0.1,
  ease:'power.in'
},">")

const IntoBtn=document.querySelector('.IntoBtn');
let IntoBtnText=[...'Know About Him']

IntoBtnText.forEach((elem)=>{
  IntoBtn.innerHTML+=`<span class='Intro-Btn-char '>${elem==' '?'&nbsp':elem}</span>`
})


IntoBtn.addEventListener('mouseenter',()=>{
  gsap.to('.Intro-Btn-char',{
  rotateX:360,
  stagger:0.1,
  duration:0.3,
  ease:'power.in'
})
})

IntoBtn.addEventListener('mouseleave',()=>{
  gsap.set('.Intro-Btn-char',{
  rotateX:0,
})
})









// dynamic cards create here

const stories = [
    {
        heading: "Medusa's Curse",
        paragraph:
            "Once a beautiful priestess of Athena, Medusa was transformed into a fearsome Gorgon whose gaze turned mortals to stone. Discover the tragedy, betrayal, and legend behind one of Greek mythology's most iconic figures.",
        image:
            "https://i.pinimg.com/1200x/b9/b0/ad/b9b0ad8677f95ec45a23d501f049df19.jpg"
    },
    {
        heading: "Perseus: The Hero",
        paragraph:
            "Follow the legendary journey of Perseus, the fearless hero chosen to defeat Medusa. Armed with divine gifts from the gods, he faced impossible trials and became one of Greece's greatest champions.",
        image:
            "Perseus.jpg"
    },
    {
        heading: "Poseidon: Lord of the Seas",
        paragraph:
            "The mighty god of oceans, storms, and earthquakes, Poseidon ruled the seas with his legendary trident. Discover the tales of his power, rivalries, and the mysteries hidden beneath the waves.",
        image:
            "https://i.pinimg.com/1200x/e8/33/43/e83343ee8c8dd3a759128ebdc6241df6.jpg"
    },
    {
        heading: "Apollo: God of Light",
        paragraph:
            "The radiant god of the sun, music, prophecy, and healing, Apollo represented harmony and wisdom. Explore the legends of the Olympian whose light guided gods and mortals alike.",
        image:
            "Apollo.jpg"
    },
    {
        heading: "Aphrodite: Goddess of Beauty",
        paragraph:
            "Born from the sea foam, Aphrodite symbolized love, beauty, and desire. Explore the myths of the goddess whose charm could influence both gods and mortals.",
        image:
            "https://cdnb.artstation.com/p/marketplace/presentation_assets/002/729/919/large/file.jpg?1685003208"
    },
    {
        heading: "Zeus: King of Olympus",
        paragraph:
            "The ruler of the skies and the most powerful Olympian god, Zeus commanded thunder and lightning. Explore the legends of the king who shaped the destiny of gods and humanity.",
        image:
            "https://i.pinimg.com/736x/5e/08/57/5e0857b2b469e457078e21c21f0c8d0f.jpg"
    },
    {
        heading: "Athena: Goddess of Wisdom",
        paragraph:
            "Born from the mind of Zeus, Athena represented wisdom, strategy, and courage. Discover the stories of the goddess who guided heroes with intelligence and strength.",
        image:
            "Athena.jpg"
    },
    {
        heading: "Ares: God of War",
        paragraph:
            "The fierce god of battle and conflict, Ares embodied the chaos and power of war. Learn about the warrior spirit and legends surrounding one of Olympus' strongest fighters.",
        image:
            "Ares.png"
    }
];

const ParantCard=document.querySelector('.ParantCard')
let html=''
stories.map((elem)=>{
    let Element=`
    <div class="group big-shoulders-stencil overflow-hidden border w-[25rem]
     h-[50rem] lg:h-[35rem]  lg:w-[70rem]     md:h-[67rem]  md:w-[48rem]  overflow-hidden   rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/20  relative transition hover:-translate-y-1 hover:border-yellow-400">
        <div class=" h-full ">
            <img src=${elem.image} alt="Greek sculpture" class="h-full w-full object-cover transition duration-500  group-hover:scale-105 opacity-[0.8]"  />
        </div>
        <div class="flex flex-col gap-3 absolute bottom-0 p-6 text-white">
            <h1 class="text-2xl font-semibold uppercase">${elem.heading}</h1>
            <p class="text-sm leading-6 text-gray-300">
            ${elem.paragraph}
            </p>
            <div class=" flex flex-col  gap-3 sm:flex-row ">
                <button class="story-card-btn rounded-md border border-yellow-400 px-6 py-3 text-sm font-semibold uppercase tracking-wide flex  transition bg-yellow-400 text-[#121C30] ">
                ${
                  [..."read the story"].map((elem)=>{
                    return `<span class='story-card-chr'>${elem ==' '?'&nbsp':elem}</span>`
                  })
                  .join('')
                }
                </button>
                            
            </div>
        </div>
    </div>
    
    `
    html+=Element
})
ParantCard.innerHTML=html;


// story card btn animation
const storyCardBtn = document.querySelectorAll(".story-card-btn");

storyCardBtn.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    gsap.to(btn.querySelectorAll(".story-card-chr"), {
      rotateX: 360,
      stagger: 0.05,
      duration: 0.3,
      ease: "power1.inOut"
    });
  });

  btn.addEventListener("mouseleave", () => {
    gsap.set(btn.querySelectorAll(".story-card-chr"), {
      rotateX: 0
    });
  });
});




const storySection = document.querySelector(".StorySection");

gsap.to(".ParantCard", {
    x: () => "-88%",
    duration:1,
    ease: "none",
    scrollTrigger: {
        trigger: ".StorySection",
        markers:false,
        start: "top top",
        end: () => `+=${ParantCard.scrollWidth}`,
        scrub: 1,
        pin: true
    }
});

const VideoImageTl = gsap.timeline({});

VideoImageTl.to(".VideoHerotext h1", {
    scale: 190,
    ease:'none',
    scrollTrigger: {
    trigger: ".VideoHerotext",
    start: "top top",
    end: "bottom top",
    markers:false,
    scrub: 2,
    pin: true,

    onLeave: () => {
      gsap.set(".VideoHerotext h1", {
        display: "none"
      });
    },

    onEnterBack: () => {
      gsap.set(".VideoHerotext h1", {
        display: "flex"
      });
    }
  }
  })


//   image change transformations


const ChangeImg = [
  {
    Heading: "Zeus",
    text: "King of Olympus",
    img: "https://i.pinimg.com/736x/5e/08/57/5e0857b2b469e457078e21c21f0c8d0f.jpg",
  },
  {
    Heading: "Medusa",
    text: "The Cursed beauty",
    img: "https://nypost.com/wp-content/uploads/sites/2/2024/10/AdobeStock_573083215.jpeg?resize=1536,1024&quality=75&strip=all",
  },
  {
    Heading: "Aphrodite",
    text: "The divine embodiment of beauty",
    img: "https://i.pinimg.com/1200x/f2/cd/b1/f2cdb134d41987d5fe41b25024d01e37.jpg",
  },
  {
    Heading: "Artemis",
    text: "Guardian of the wilderness",
    img: "Artamis.jpg",
  },
  {
    Heading: "Perseus",
    text: "The slayer of Medusa",
    img: "PerseusKillingMedusa.jpg",
  },
];

let ImageIdx = 0;
const ImageParant = document.querySelector(".VideoImg");

function ImageChange() {
  ImageParant.innerHTML = `
    <div class="imgCards relative h-full w-full">
      <img
        class="changeImg h-full w-full object-cover"
        src="${ChangeImg[ImageIdx].img}"
      />
      <h2 class="changeText absolute inset-0 flex flex-col justify-end items-center pb-10 text-white uppercase text-9xl">
        ${ChangeImg[ImageIdx].Heading}
        <span class="text-4xl">${ChangeImg[ImageIdx].text}</span>
      </h2>
    </div>
  `;

  gsap.from(".changeImg", {
    opacity: 0,
    scale: 1.2,
    duration: 1,
    ease: "power2.out",
  });

  gsap.from(".changeText", {
    opacity: 0,
    y: 80,
    duration: 1,
    delay: 0.2,
  });

  ImageIdx = (ImageIdx + 1) % ChangeImg.length;
}

ImageChange();
setInterval(ImageChange, 3000);


gsap.from(".VideoImg ", {
    scale: 0,
    duration:2,
    ease: "power2.in",
    scrollTrigger:{
        trigger: ".VideoImg",
        start: "top top",
        end: "bottom top",
        scrub: 2,
        pin: true,
    }
  }, ">");


  // dust particles animation

  let dustContainer=document.querySelector('.dustContainer');

  for(let i=0;i<50;i++){
    const particle=document.createElement('div');
    particle.className='particle';

    particle.style.top=Math.random()*100+"vw";
    particle.style.left=Math.random()*100+"vw";

    dustContainer.appendChild(particle);

    gsap.to(particle,{
      y:-window.innerHeight-200,
      x:'random(-80,80)',
      opacity:0,
      duration:gsap.utils.random(10,20),
      repeat:-1,
      ease:'none',
      delay:Math.random()*10
    });
  }