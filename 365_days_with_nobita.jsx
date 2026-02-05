import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function LoveLetterEnvelope() {
  const [open, setOpen] = useState(false);


  useEffect(() => {
    const audio = new Audio("https://www.bensound.com/bensound-music/bensound-acousticbreeze.mp3");
    audio.loop = true;
    audio.volume = 0.1; // Set volume low for smooth background music
    if (open) audio.play();
    return () => audio.pause();
  }, [open]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100 p-4">
      {!open ? (
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => setOpen(true)}
          className="cursor-pointer bg-white w-64 h-40 rounded-xl shadow-xl flex items-center justify-center text-xl font-semibold"
        >
          📩 Open your letter
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white max-w-2xl w-full p-6 rounded-2xl shadow-2xl overflow-y-auto h-[80vh]"
        >
          <h1 className="text-3xl text-center font-bold mb-4 text-purple-600">Happy 1st Anniversary❤️</h1>
          <p className="italic text-center mb-6">A year of love, growth, patience, and choosing each other every day</p>

          <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
            <p>Happy 1st Anniversary, my love ❤️</p>
            <p>One year of love, memories, growth, laughter, tears, and learning. It feels so unreal yet so beautiful at the same time. It's been a year since we started this journey not knowing exactly what the future would bring, but here we are now still together, still choosing each other, still loving each other despite everything we’ve been through. And I couldn’t be more thankful and proud of us for reaching this milestone.
This past year with you has been one of the most meaningful chapters of my life. You brought so much happiness into my world. You became my safe place, my comfort, my best friend, and my favorite person. You made me feel loved in ways I never thought I would feel.
I love how we laugh together, how we talk about random things, how we share our days, and how we’re always there for each other even when things get hard. Even the simple moments with you became special because it was with you.
Our relationship was never perfect, and I think that’s what made it real and beautiful. We had our happy days where everything felt light and fun, and we also had heavy days where we didn’t understand each other and ended up hurting each other. We had misunderstandings, arguments, and moments where things felt so hard.
But through all of that, we still stayed. We still chose to fix things instead of giving up. And that’s something I will always be proud of.
There were so many times when I was emotional, sensitive, jealous, overthinking, and hard to deal with. There were moments when I let my fears and pain control my actions. There were times when I pushed you away even though deep inside I just wanted you to hold me closer.
But you stayed.
 You were patient.
 You tried to understand me.
Thank you for loving me even when I wasn’t easy to love.
 Thank you for choosing me even when I made mistakes.
 Thank you for staying when things weren’t perfect.
I also want to say I’m sorry that we can’t celebrate our first anniversary in person. I know it would’ve been so nice to be together, to hug you, and to spend this special day side by side. But I hope you understand that we’re doing this because we’re saving. Even though we’re not together physically today, my heart is always with you. Our love isn’t measured by distance or by where we celebrate it’s measured by how much we care, how much effort we give, and how we keep choosing each other every day.
I promise that when we finally get to celebrate together in person, it will be even more special and worth the wait.</p>
            <p>I know that after our cool off, things aren’t the same as before, and I completely understand why. I hurt you, and because of that, some things between us changed. It breaks my heart to know that I caused you pain. I don’t blame you for feeling more cautious or distant now.
But please know that I’m truly sorry from the bottom of my heart. I regret my mistakes deeply, and I want to work on becoming a better person for you and for us.
I believe that with time, patience, and love, we can heal and grow stronger together. I’m willing to do whatever it takes to make things right, because you mean everything to me.
That cool off made me realize how much I truly love you. It made me realize how important you are in my life. It made me realize that I don’t want a life without you in it. It made me realize that love isn’t about running away when things get hard, but about staying and fixing things together.
I also want to say I’m sorry for not always being the perfect girlfriend for you or being immature. I know there were times when I became too emotional, overthinking, jealous, and even toxic without realizing it. I’m really sorry for the moments I hurt you, misunderstood you, or made you feel stressed instead of comforted.
Sometimes my fears and insecurities took over, and I ended up acting in ways I didn’t mean to. I never wanted to be a bad girlfriend or someone who would make your life harder. All I ever wanted was to love you and make you happy.
Please forgive me for my flaws and mistakes. I’m still learning how to love better, communicate better, and grow as a person and as your girlfriend. I promise that I’m doing my best every day to change for the better not just for myself, but for us.
I may not be perfect, but my love for you is real, and I will keep working on myself so I can give you the love, peace, and assurance you deserve.
I also want to apologize for not always being able to comfort you or help you with your problems the way you deserve.I can listen to your rants, but I’m not always good at comforting you. I’m sorry if sometimes I added to your stress instead of easing it.
The only way I know how to help sometimes is by letting you spend more time with your friends, because I know when you’re with them, your happiness is on a different level. That’s why when you’re playing or hanging out with them, I don’t bother you, I just want you to enjoy and have fun.
That cool off was so hard for me. I missed your voice, your laugh, and our calls so much. I missed the times you would share your screen with me  even if I didn’t always watch, it meant everything to me because it was your way of assuring me and letting me feel close to you.
During that time, I made so many realizations. I realized that sometimes it was also my fault why you got jealous or overthought things, because I failed to give you enough assurance. And for that, I’m really sorry.
I also know I hurt you with the harsh words I said before. I was numb and not thinking clearly, but that doesn’t excuse what I said. You never deserved those words, and I’m truly sorry for hurting you.
Thank you for not giving up on us.
 Thank you for choosing to come back.
 Thank you for still loving me even after everything that happened.
That means more to me than you’ll ever know.
I promise to do better. I promise to communicate more. I promise to give you more assurance. I promise to love you in a healthier and more mature way.
</p>
          
            <p>This one year with you wasn’t just about happiness, it was about growth. We learned how to understand each other better, how to forgive, how to be patient, and how to love more deeply. And I’m thankful for every lesson because it made our relationship stronger.
I’m so proud of you, proud of the person you are, proud of how hard you try, proud of how you love me, and proud that I get to call you mine.
Sometimes I think about how far we’ve come from the beginning until now, and it makes my heart so full. We’ve been through so much in just one year, yet here we are still holding on to each other. It shows how strong our love is.
I’m also thankful to God for bringing you into my life. I truly believe that our love is guided by Him. As the Bible says, “Love is patient, love is kind. It does not envy, it does not boast, it is not proud.” (1 Corinthians 13:4) And that verse reminds me so much of what we are learning to become together, patient, kind, and full of love.
I know there will still be challenges ahead of us. I know there will be days when we don’t agree, when things feel hard again, when emotions get heavy. But I want you to know that no matter what happens, I will keep choosing you. I will keep fighting for us. I will keep loving you through the good days and the bad days.
Because you are worth it.
Our love is worth it.
I don’t want a perfect relationship. I just want a real one. where we grow together, understand each other, support each other, and stay together no matter what. And I’m so happy that I get to have that kind of love with you.
Thank you for making this year so special. Thank you for all the memories we created together. Thank you for all the effort you put into us. Thank you for all the love you gave me.
You made my life brighter.
You made my heart happier.
You made me feel loved in ways I never imagined.
As we celebrate our first anniversary, I just want you to know how much I love you more than words can ever explain. My love for you continues to grow every single day.
I can’t wait to experience more life with you by my side. I can’t wait to make more memories with you. I can’t wait to continue growing with you.
Happy 1st Anniversary, my love ❤️
 My Nobita 🤍
Thank you for an amazing year.
Thank you for loving me.
Thank you for staying with me.
I love you so much always and forever. 💕
</p>
            
            <p className="font-semibold">Your girl 💖</p>
          </div>
        </motion.div>
      )}

      {open && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "100%", x: Math.random() * window.innerWidth }}
              animate={{ y: "-10%" }}
              transition={{ duration: 6 + Math.random() * 4, repeat: Infinity }}
              className="text-2xl"
            >
              {i % 2 === 0 ? "❤️" : "💜"}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
