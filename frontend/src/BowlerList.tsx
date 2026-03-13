import { useEffect, useState } from 'react';

// Define the structure of the data coming from your ASP.NET API
interface Bowler {
    bowlerId: number;
    bowlerFirstName: string;
    bowlerMiddleInit: string;
    bowlerLastName: string;
    // Update this part:
    team: {
        teamName: string;
    }; 
    bowlerAddress: string;
    bowlerCity: string;
    bowlerState: string;
    bowlerZip: string;
    bowlerPhoneNumber: string;
}

function BowlerList() {
    const [bowlerData, setBowlerData] = useState<Bowler[]>([]);

    useEffect(() => {
    const fetchBowlers = async () => {
      // Replace this URL with your actual ASP.NET API endpoint
        const response = await fetch('http://localhost:5024/api/bowler');
        const data = await response.json();
        setBowlerData(data);
    };
    fetchBowlers();
    }, []);

    return (
    <div className="container">
        <div className="row">
        <h3 className="text-center">Active Bowlers (Marlins & Sharks)</h3>
        </div>
        <table className="table table-bordered table-striped">
        <thead className="thead-dark">
            <tr>
            <th>Bowler Name</th>
            <th>Team Name</th>
            <th>Address</th>
            <th>City</th>
            <th>State</th>
            <th>Zip</th>
            <th>Phone</th>
            </tr>
        </thead>
        <tbody>
            {bowlerData.map((b) => (
            <tr key={b.bowlerId}>
                <td>
                {b.bowlerFirstName} {b.bowlerMiddleInit} {b.bowlerLastName}
                </td>
                <td>{b.team?.teamName}</td>
                <td>{b.bowlerAddress}</td>
                <td>{b.bowlerCity}</td>
                <td>{b.bowlerState}</td>
                <td>{b.bowlerZip}</td>
                <td>{b.bowlerPhoneNumber}</td>
            </tr>
            ))}
        </tbody>
        </table>
    </div>
    );
}

export default BowlerList;