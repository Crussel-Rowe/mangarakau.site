      // Simple JavaScript "database" - your data sets
        const weatherData = [
        
            // Tues 30
            [
                ['Tues',    '03:52',    '10:03',    '16:26',    '22:53',    '-'],
                ['30',      '1.9m',     '0.8m',     '1.9m',     '0.8m',     '-']
            ],

            // Weds 01
            [
                ['Weds',    '05:12',    '11:24',    '17:49',    '-',        '-'],
                ['01',      '1.9m',     '0.8m',     '2.0m',     '-',        '-']
            ],

            // Thurs 02
            [
                ['Thurs',   '-',       '00:10',     '06:25',    '12:37',    '18:56'],
                ['02',      '-',       '0.7m',      '2.0m',     '0.7m',     '2.1']
            ],

            // Fri 03
            [
                ['Fri',     '-',      '01:11',      '07:26',  '13:36',     '19:50'],
                ['03',      '-',      '0.5m',       '2.1m',   '0.5m',      '2.3m']
            ],

            // Sat 04
            [
                ['Sat',     '--:--',    '02:03',    '08:17',    '14:25',    '20:36'],
                ['04',      '--.--',     '0.3m',     '2.3m',     '0.3m',     '2.5m']
            ],

            // Sun 05
            [
                ['Sun',     '--:--',    '02:48',    '09:02',    '15:09',    '21:19'],
                ['05',      '--.--',    '0.1m',     '2.6m',     '0m',       '2.8m']
            ],

            // Mon 06
            [
                ['Mon',     '--:--',    '03:32',    '09:45',    '15:51',    '22:01'],
                ['06',      '--.--',    '-0.2m',    '2.8m',     '-0.2m',    '2.9m']
            ],

            // Tues 07
            [
                ['Tues',    '--:--',    '04:14',    '10:27',    '16:32',    '22:43'],
                ['07',      '--.--',    '-0.3m',    '2.9m',     '-0.3m',    '3.1m']
            ],

            // Weds 08
            [
                ['Weds',    '--:--',    '04:57',    '11:09',    '17:15',    '23:27'],
                ['08',      '--.--',    '-0.4m',    '3.0m',    '-0.3m',     '3.1m']
            ],

            // Thurs 09
            [
                ['Thurs',   '--:--',     '05:41',   '11:51',    '17:59',    '--:--'],
                ['09',      '--.--',     '-0.4m',   '3.0m',     '-0.3m',    '--.--']
            ],
            
            // Fri 10
            [
                ['Fri',     '00:02',        '06:26',        '12:36',        '18:46',        '--:--'],
                ['10',      '3.0m',         '-0.2m',        '2.9m',         '-0.2m',        '--.--']
            ],

            // Sat 11
            [
                ['Sat',     '01:01',        '07:14',        '13:25',        '19:38',        '--:--'],
                ['11',      '2.9m',         '-0.1m',        '2.7m',         '0m',            '--.--']
            ],

            // Sun 12
            [
                ['Sun',     '01:56',        '08:08',        '14:21',        '20:39',        '--:--'],
                ['12',      '2.6m',         '0.2m',        '2.5m',          '0.2m',            '--.--']
            ],

            // Mon 13
            [
                ['Mon',     '03:01',        '09:10',       '15:30',       '21:52',        '--:--'],
                ['13',      '2.4m',         '0.4m',        '2.3m',         '0.4m',        '--.--']
            ],

            // Tues 14
            [
                ['Tues',    '04:17',        '10:25',       '16:52',       '23:14',        '--:--'],
                ['14',      '2.2m',         '0.5m',        '2.2m',         '0.5m',        '--.--']
            ]

        ];

        let currentPage = 0;
        const maxPages = weatherData.length;

        // Elements
        const tableBody = document.getElementById('tableBody');
        const pageInfo = document.getElementById('pageInfo');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        // Function to render the current data set
        function renderTable() {
            // Clear existing rows
            tableBody.innerHTML = '';
            
            // Add new rows from current dataset
            const currentData = weatherData[currentPage];
            currentData.forEach(rowData => {
                const row = document.createElement('tr');
                rowData.forEach(cellData => {
                    const cell = document.createElement('td');
                    cell.textContent = cellData;
                    row.appendChild(cell);
                });
                tableBody.appendChild(row);
            });

            // Update page info
            pageInfo.textContent = `Page ${currentPage + 1} of ${maxPages}`;
            
            // Update button states
            prevBtn.disabled = currentPage === 0;
            nextBtn.disabled = currentPage === maxPages - 1;
        }

        // Navigation functions
        function nextPage() {
            if (currentPage < maxPages - 1) {
                currentPage++;
                renderTable();
            }
        }

        function prevPage() {
            if (currentPage > 0) {
                currentPage--;
                renderTable();
            }
        }

        // Event listeners
        nextBtn.addEventListener('click', nextPage);
        prevBtn.addEventListener('click', prevPage);

        // Initialize table
        renderTable();
    