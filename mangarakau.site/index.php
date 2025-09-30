<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Mangarakau Site | Site for Westhaven locals' information, tides, weather, and more. </title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="typing-effect.css">
    <link rel="stylesheet" href="formatting.css">
    <link rel="stylesheet" href="weather.css">
    <link rel="stylesheet" href="tides.css">
    <link rel="stylesheet" href="top-card.css">
    
    <link rel="icon" type="image/png" href="favicon.png">   
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=IM+Fell+Great+Primer+SC&family=Train+One&family=Bungee+Inline&family=Bitcount+Prop+Single+Ink:wght@100..900&family=Codystar:wght@300;400&family=Cabin+Sketch:wght@400;700&family=Expletus+Sans:ital,wght@0,400..700;1,400..700&family=Luxurious+Roman&family=Major+Mono+Display&family=Monoton&display=swap');
    </style>
</head>
<body>
    <!-- Sidebar Navigation -->
    <nav class="sidebar" id="sidebar">
        <div class="sidebar-header">
            <img src="images/airis_mini.webp" alt="Header Image">
        </div>
        <ul class="nav-links">
            <li><a href="#home"><span class="hme-nav">HOME</span></a></li>
            <li><a href="#weather"><span class="wthr-nav">WEATHER</span></a></li>
            <li><a href="#tides"><span class="tides-nav">TIDES</span></a></li>
            <li><a href="#roads"><span class="roads-nav">ROADS</span></a></li>
            <li><a href="#blog"><span class="blog-nav">BLOG</span></a></li>
            <li><a href="#contact"><span class="con-nav">CONTACT</span></a></li>
        </ul>
    </nav>

    <!-- Overlay for mobile -->
    <div class="overlay" id="overlay"></div>

    <!-- Main Container -->
    <div class="main-container">
        <!-- Top Bar -->
        <header class="top-bar">
            <button class="hamburger" id="hamburger" aria-label="Toggle navigation">
                ☰
            </button>
            <div class="logo"></div>
        </header>
<main class="content">
    <!-- Header container OUTSIDE content-wrapper -->
    <div class="header-container"></div>
    <div class="content-wrapper">
        <!-- THE INTRUSIVE FRAME -->
        <div class="intrusive-frame"></div>
        <!-- ALL sections go inside ONE content-sections wrapper -->
        <div class="content-sections">
            <!-- Home section -->
            <section class="content-section" id="home">
                <div class="top-card">
                    <div class="top-card-content">
                        <img class="topcrd-img" src="images/wood-sign.webp"/>
                    </div>
                </div>
            </section>

            <!-- Weather section -->
            <section class="content-section" id="weather">
                <div class="polaroid">
                    <div class="card-content">
                        <p class="weathtag">Weather:</p><br>
                        
                        <table class="weather-table">
                            
                            <tr>
                                <th class="wth-clm-left"><span class="wthtxt-bld">Tues 30th Sept, 20205</span></th>
                                <th class="wth-clm-right"><span class="wthtxt-reg">The clear spell continues, with no particular reason to expect anything other than a light shower throughout the day.The wind may have abated a little overnight, but shoould increase in intensity over the course of the day, nothing dramatic though.</span></th>
                            <tr>

                            <tr><th></th><th></th></tr>
                            <tr><th></th><th></th></tr>

                            <tr>
                                <th class="wth-clm-left"><span class="wthtxt-bld">Weds 1st Oct, <br>2025:</span></th>
                                <th class="wth-clm-right"><span class="wthtxt-reg">The brief respite may be over for the minute, with heavy to decent rainfall anticipated to arrive as early as 7am, although likely to set in properly around 10am. The rain should come accompanied by some decent winds, ghusts as strong as 20 knots. Conditions should ease by the end of the day however, with similar pattern looking to emerge for Thursday. <br><br></span></th>
                            </tr>

                            <tr><th></th><th></th></tr>
                            <tr><th></th><th></th></tr>

                            <tr>
                                <th class="wth-clm-left"><span class="wthtxt-bld">Thurs 2nd Oct, 2025:</span></th>
                                <th class="wth-clm-right"><span class="wthtxt-reg">A repeat of Wednesday it seems, with rainfall predicted around 10am - lunchtime with moderate winds possibly switching to northerly.<br><br></span></th>
                            </tr>

                            <tr><th></th><th></th></tr>
                            <tr><th></th><th></th></tr>

                            <tr>
                                <th class="wth-clm-left"><span class="wthtxt-bld">Fri 3rd Oct, 2025:</span></th>
                                <th class="wth-clm-right"><span class="wthtxt-reg">Friday starts out clear, those northerly breezes seeming to keep it up overnight. Again, we may see showers move in from the west in the evening.<br><br></span></th>
                            </tr>

                            <tr><th></th><th></th></tr>
                            <tr><th></th><th></th></tr>
                        </table>
                        <br>
                        <br>
                        <span class="wthtxt-tiny"><strong>Note: </strong>These forecasts are the admin's own opinion based on meteorological information found freely online.</span>
                    </div>
                </div>
            </section>

            <!-- Tides section -->
            <section class="content-section" id="tides">
                <div class="polaroid">
                    <div class="card-content">
                        <p class="tidestag">Tides:</p><br>
        
                        <div class="table-controls">
                            <button class="nav-button" id="prevBtn">◀ Prev.</button>
                            <span class="page-info" id="pageInfo">Page 1 of 3</span>
                            <button class="nav-button" id="nextBtn">Next ▶</button>
                        </div>

                        <table class="polaroid-table" id="dataTable">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>High</th>
                                    <th>Low</th>
                                    <th>High</th>
                                    <th>Low</th>
                                    <th>High</th>
                                </tr>
                            </thead>
                            <tbody id="tableBody">
                                <!-- Data will be inserted here by JavaScript -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- Roads section -->
            <section class="content-section" id="roads">
                <div class="polaroid">
                    <div class="card-content">
                        <p class="roadstag">Roads:</p><br>
                        <p>More content.</p>
                        <p>More content.</p>
                        <p>More content.</p>
                        <p>More content.</p>
                    </div>
                </div>
            </section>

            <!-- Blog section -->
            <section class="content-section" id="blog">
                <div class="polaroid">
                    <div class="card-content">
                        <p class="blogtag">Blog:</p><br>
                        <p>More content.</p>
                        <p>More content.</p>
                        <p>More content.</p>
                        <p>More content.</p>
                    </div>
                </div>
            </section>

            <!-- Contact section -->
            <section class="content-section" id="contact">
                <div class="polaroid">
                    <div class="card-content">
                        <p class="contag">Contact:</p><br>
                        <span class="bsc-p">Contact Details to come:</span><br>
                        <span class="bsc-p">-</span><br>
                        <span class="bsc-p">-</span><br>
                        <span class="bsc-p">-</span><br>
                        <span class="bsc-p">-</span><br>
                    </div>
                </div>
            </section>
        </div>            
        </div>   
        </div> <!-- End content-sections -->
    </div> <!-- End content-wrapper -->
    
</main>
</div>


<script src="main.js"></script>
<script src="tides.js"></script>
<script src="typing-effect.js"></script>
    
</body>
</html>