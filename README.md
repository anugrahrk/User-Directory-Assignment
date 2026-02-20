# React.js User Directory Assignment

## Setup

1. Clone the repository
2. ` cd user-directory`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`

## Explanation of Search Logic

  Search logic is implemented using a Zustand store searchTerm element. So, I have divided the project components into three separate components: MapView, which handles the React-Leaflet and OpenStreetMap logic and rendering; UserList, which handles the user components, selection, etc.; and a separate search component. So, when a user searches, it gets stored inside the searchTerm, and filtering is done individually on the UserList and MapView components.

  There is a loading and error state as well because the UserList is dependent on an external API; a loader will be rendered if loading is true, and if there is an error, an error text will be rendered. Here, for search, we combine the first and last name and check if the search term is included in that; if so, it is filtered out using a filter function, both separately on each component. In MapView, if the name matches, then that user's lat and long will be displayed using a custom pin.


## OpenStreetMap customizations implemented
 As I have never implemented maps in my projects, I haven't used React-Leaflet, so I had to take external reference from AI and docs. So, from my research, I came to know that with React-Leaflet, it is easy to implement OpenStreetMap, so I implemented that. For customization, I added a footer with copyright and customized the pins; for that also, I have used AI.

 So, during my research, I found out Leaflet provides pin components, so I used them and customized them for selected users and filtered users. A selected user will have a different pin compared to others, and as per the search term, only the filtered users' lat and long will be represented with pins.

 Also used useMap Hook to get the map instance and flyTo method to animate the map to the selected user's location.

### Assumptions 
1. Assumed that api always returned valid geo cordinated, but later found out it didnt.
2. Never thought of implementing a card to show user details when hovered on the pin, but got some extra time to polish so implemented it.
3. As i have never implemented OpenStreet map nor react leaftlet, my first impression where to get api from openstreetmap website and show it inside an iframe, later with the help of ai and leaflet docs found out it provided a map by default.
4. At first thought of implementing this with js.but as most of the functionalities depend on external api implemnted this project in typescript.

### Limitations
1. No pagenation implemented as the data is small.
2. If two users have same location markers may overlap.
3. Map performance will drastically decreased if more users are added.Due to the way the markers are implemented.
4. As search logic is implemented in clientside perfomance can decrease, also instaed of a single filtering logic its repeated in userList and MapView Components.
### Improvements
1. As the data is static we could have cached it to improve perfomance.
2. Write test cases and test the website extensively.
3. If i get extra time i will think of a better way to fix marker clustering, so ui becomes clean
4. Add a toast to notify if user is offilne.
5. Implement dark mode.

*P.S-  Most of the CSS have been implemented with help of AI*