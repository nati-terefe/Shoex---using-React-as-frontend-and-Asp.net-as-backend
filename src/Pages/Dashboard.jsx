import React, { useState, useEffect } from 'react';
import { XYPlot, LineSeries, XAxis, YAxis, VerticalGridLines, HorizontalGridLines, ChartLabel } from 'react-vis';
import styled from 'styled-components';
import { useParams, useNavigate } from "react-router-dom";
import { withRouter, useLocation } from "react-router-dom";
import gg from "../Components/Assets/back12.jpg"


const StyledAdminDashboard = styled.div`
display: flex;
height: 100vh;
overflow: hidden;
background-color: #F0F5F9; 
`;


const SideBar = styled.div`
width: 200px;
background-color:#ADD8E6; /*  sidebar background color */
backdrop-filter: blur(10px);
padding: 20px;
color: #FFF; 
`;


const StyledGraph = styled.div`
flex: 1;
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
background-image: url(${process.env.PUBLIC_URL}/back12.jpg); /* Replace with your image path */
background-size: cover; /* Cover the entire container */
backdrop-filter: blur(30px);
overflow: hidden;
background-color: orange; 

`;

const AdminLinks = styled.ul`
list-style: none;
padding: 0;
margin: 0;
margin-top: 20px; /* Adjusted top margin */
`;

const AdminLink = styled.li`
  margin-bottom: 10px;
`;

const AdminNavLink = styled.a`
text-decoration: none;
font-weight: light;
color: black; 
// the link colors
font-size: 16px;
display: block;
padding: 15px 30px; /* Adjusted padding */
margin-bottom: 10px;
border-radius: 10px; /* Rounded corners */
transition: background-color 0.3s ease;
box-shadow: 0 0 80px rgba(0, 0, 0, 0.3);

&:hover {
  background-color: #3498db; /* Darker background on hover */
}
`;

const MovingLineGraph = () => {
  const [lineData, setLineData] = useState([{ x: 0, y: 65 }]);
  const [xValue, setXValue] = useState(1);
  const { adminname } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
//to extract the username because its sent in a query  (username=admin)
  const extractUsername = () => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get('username') || 'defaultUsername';
  };

  const username = extractUsername();
  useEffect(() => {
    const interval = setInterval(() => {
      setLineData((prevData) => [...prevData, { x: xValue, y: Math.random() * 100 }]);
      setXValue((prevXValue) => prevXValue + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [xValue]);

  return (
    <StyledAdminDashboard>
      <SideBar>
        <h1 style={{ color: 'black', fontSize: '28px', margin: '20px 0', textAlign: 'center', fontWeight: 'lighter'}}>Dashboard</h1>
        <AdminLinks>
          <AdminLink ><AdminNavLink href="/Addadmin">👤Add Admin</AdminNavLink></AdminLink>
          <AdminLink>
              <AdminNavLink  href={`/Editprofile/${username}`}>✂Edit Profile</AdminNavLink>
            </AdminLink>
          <AdminLink><AdminNavLink href="/Addproduct">➕Add Product</AdminNavLink></AdminLink>
          <AdminLink><AdminNavLink href="/Allproduct">🔤All Products</AdminNavLink></AdminLink>
          <AdminLink><AdminNavLink href="/login">🔑Logout</AdminNavLink></AdminLink>
        </AdminLinks>
      </SideBar>
      

      <StyledGraph>
        <XYPlot width={800} height={400} animation>
          <VerticalGridLines style={{ stroke: '#444' }} />
          <HorizontalGridLines style={{ stroke: '#444' }} />
          <XAxis style={{ stroke: '#fff' }} />
          <YAxis style={{ stroke: '#fff' }} />
          <LineSeries data={lineData} style={{ stroke: '#3498db', strokeWidth: 13 }} />

          {/* Title */}
          <ChartLabel
            text="Shoe Sales Over Time"
            className="title"
            includeMargin={false}
            xPercent={0.5}
            yPercent={0.05}
            style={{ fill: 'lightblue', fontSize: '26px', textAnchor: 'middle', fontWeight: 'bolder' }}
          />

          {/* X-Axis Label */}
          <ChartLabel
            text="Time (days)"
            className="x-axis-label"
            includeMargin={false}
            xPercent={0.9}
            yPercent={0.95}
            style={{ fill: 'lightblue', fontSize: '18px', textAnchor: 'bottom' }}
          />

          {/* Y-Axis Label */}
          <ChartLabel
            text="Sales (units)"
            className="y-axis-label"
            includeMargin={false}
            xPercent={0.02}
            yPercent={0.1}
            style={{ fill: 'lightblue', fontSize: '18px', textAnchor: 'top', transform: 'rotate(-90deg)' }}
          />
        </XYPlot>
      </StyledGraph>
    </StyledAdminDashboard>
  );
};

export default MovingLineGraph;
