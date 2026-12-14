!!Containment Breach!!

==Project Overview==

For my project, I made a 2D surveillance-based horror game developed using p5.js. The player navigates through an experimental facility while avoiding different security systems, including CCTV cameras which rotate to scan the rooms, and a movement-sensitive sensor. The objective is to reach the final room and shut down the surveillance system without being detected and eliminated.

==================================================================

==================================================================

==The development process==

==Stage 1: Concept development==

Before starting with my project, I made a moodboard of different sources for visual inspiration of my concept. Then, I went into ClipStudioPaint to sketch the layout of the game and developed it further by drawing the overall design, atmosphere and what objects I want present in the game. After I established my final design, I began with creating my project inside p5.js.
 

==Stage 2: Initial Setup==

Firstly, I began by creating the 900x600 game canvas and establishing the player's starting position, size and movement speed with the global variables to adjust later when I implement player movement. Then, I developed the player controller using keyboard input, allowing the player to move around using the directional keys.

One of my initial challenges was making sure the player could move without passing through walls and objects, which led me to develop collision detection and separate the player's horizontal and vertical movement calculations.


==Stage 3: Room layout==

After I was done with player movement, I made four connected rooms for the main progression of the game, each room with a different purpose and layout. These included a containment room, an office/observation room, an experimental room and finally the security room.

Then, to each room I added objects such as the examination bed, desks and partitions, containment tubes, and lastly the terminal. 


==Stage 4: CCTV Cameras==

Then I started developing the cameras in Rooms 2 and 3, this was one of the more technically challenging stages because I needed to calculate whether the player was inside the camera's fields of vision, even when the cameras were rotating.

For this section, I did research into trigonometry, including sine, cosine and inverse tangents, alongside coordinate transformations and rotation matrices. I applied these concepts to calculate the player's position relative to each camera's orientation, and used p5.js transformation functions to draw the rotating detection cones.


==Stage 5: Movement-Sensor==

After placing the cameras in Room 2 and Room 3, I decided to place another in Room 1 but with a different mechanic. Unlike the other cameras, this one has a sensor that responds to player movement instead of just detecting whether the player is inside its line of sight. 

I developed the different sensor states, which is scanning, tracking, and redirecting. This required me to understand conditional statements, Boolean logic and timers.

The challenge I had with this stage was making sure the sensor only eliminated the player when they were moving, so I adjusted the detection conditions so that player movement was a requirement. I also experimented with tracking delays to give the player an opportunity to react before detection resulted in elimination. I wanted this stage to have some difficulty since a containment room would have a considerable amount of security to prevent a breach. 


==Stage 6: Line of Sight==

After I implemented all the cameras, I went on to code the environmental objects blocking the camera's field of vision. I researched and experimented with line of sight calculations to determine whether an object was positioned between a camera and player, which required checking points along the line between camera and player against the positions and dimensions of obstacles. 

During the development of this stage, I encountered problems with the calculation loop, including an incorrectly written condition that caused an infinite loop. I corrected the loop condition and adjusted the coordinate calculations.


==Stage 7: Final Room, Security Terminal==

Lastly, I developed the final room around the security terminal, which is the player's main objective. The terminal displays the surveillance system's status and provides an interaction needed to shut it down. I also worked on separating the game states, including normal gameplay, player elimination and the game ending after completing the objective.


==Testing and problem-solving==

Throughout making my project, I tested individual mechanics before combining them with the rest of the game. At some points I would copy the code into a separate p5.js project in case any addition to my code would completely break it. 

I encountered many challenges while coding my project, mostly to do with camera detection, and variables or functions being declared in the wrong scope. Also with Room 1's sensor failing to detect movement, collision calculations preventing the player from moving correctly, interacting with the terminal, and game state conditions not behaving as I intended.

I approached these problems by checking relevant functions, adjusting conditions and testing the mechanics again, the overall process helped me understand the relationship between different parts of the code and the importance of organising functionality into separate functions.


==Reflection of Development==

Developing my game has improved my understanding of coding and how different functions or variables work, also with mathematical calculations and conditional logic. It has helped me with understanding player movement controls and collision detection as well.

The most challenging aspect was developing the main aspect of my game, the surveillance systems, because they required me to understand how coordinates and angles work and how it could be used to determine player detection.

I also learnt that creating a game involves a lot of testing and identifying errors, especially experimenting with different approaches and understanding why something works, mostly starting with breaking it first.

What I would like to improve on if I continued developing the project would be the organisation and efficiency of my code, since as I kept introducing more mechanics, the number of variables and functions increased, making it difficult to identify errors. I would also like to improve the visual representation of the rooms and add more details to the environment to improve the game's atmosphere and to tell the story visually.

==================================================================

==Creative Research==

The games that inspired me were Pressure on Roblox and SCP: Containment Breach.

Link to Pressure: https://www.roblox.com/games/12411473842/Pressure

Pressure: This game inspired me mostly because of the internal defence system turrets that can randomly appear when entering a new room. What inspired me most was the turrets' ability to detect the player and I wanted to adapt this into my own surveillance systems. I also took inspiration from the containment facility environment where each room represents a different area of the facility and adapted this by giving each of my rooms different functions and challenges.


Link to SCP: Containment Breach: https://store.steampowered.com/app/2178380/SCP_Containment_Breach/

SCP: Containment Breach: I took inspiration from the facility layout and the idea of having a final objective that involves interacting with a security terminal, instead of it being a nuclear shutdown, I adapted this concept by making the player's objective to reach the final room and shut down a surveillance system. 

Although Pressure and SCP: Containment Breach influenced the atmosphere and mechanics for my game, I adapted these ideas to create a smaller game focused mostly on surveillance. 

==================================================================

==Technical Research==

Throughout development, I researched different programming concepts and mathematical functions that were entirely new to me to understand how to implement the mechanics in my game.


Camera Rotation and Transformation: 
Source: https://p5js.org/examples/Transformation-Rotate/

I looked through p5.js transformations to help understand how to rotate the cameras and their fields of vision. I learnt how rotate() changes the orientation of the drawing coordinate system and how translate() changes its origin.


Rotation Matrices:
Source: https://en.wikipedia.org/wiki/Rotation_matrix

I researched rotation matrices to understand how the coordinates of an object change when it is rotated, this helped me understand how to calculate the player's position relative to a camera's direction, rather than relying on the player's normal canvas coordinates.


Linear Interpolation(lerp()):
Source: https://p5js.org/reference/p5/lerp/

I researched lerp() to understand how to smoothly transition between numerical values and applied this to Room 1 sensor's tracking behaviour which makes it gradually turn towards its target angle.


Trigonometry and Coordinates:
Sources:
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sin
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/cos
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/atan2

I researched sine, cosine, inverse tangent to understand how angles and distances can be used to calculate positions. I used these calculations to determine whether the player was within a camera's field of vision.


Line of Sight:
Sources: 
https://stackoverflow.com/questions/36535988/line-of-sight-from-point
https://gamemechanicexplorer.com/#raycasting-1
https://www.redblobgames.com/articles/visibility/

I researched into line of sight calculations and raycasting to understand how visibility can be determined in a game, I looked at examples of rays being projected from a starting point and how intersections with objects can be used to identify any obstructions. By applying these concepts into my game, it allowed the objects, such as desks, partitions and containment tubes to block the camera's detection.


Game states:
Sources: 
dmccreary.github.io/p5-textbook/chapters/05-control-flow-and-loops/
https://p5js.org/tutorials/conditionals-and-interactivity/

I researched how game states work and how they can be used to control and separate different stages of gameplay. I looked at examples of state machine logic and how conditional statements can determine which part of a game should be running depending on what current state its in.

I applied this using Boolean variables to separate normal gameplay, player elimination resulting in game end, and shutting down the surveillance system. This helped me prevent normal gameplay from continuing after either ending condition had been reached and display the appropriate end screen.

==================================================================
