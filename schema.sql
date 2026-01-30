-- Users Table
CREATE TABLE Users (
    ID SERIAL PRIMARY KEY,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Role VARCHAR(20) NOT NULL CHECK (Role IN ('Requester', 'Approver', 'Procurement', 'Admin')),
    Department VARCHAR(50),
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indents Table
CREATE TABLE Indents (
    ID SERIAL PRIMARY KEY,
    Requester_ID INT NOT NULL,
    Current_Stage VARCHAR(20) NOT NULL CHECK (Current_Stage IN ('Draft', 'Pending_Approval', 'Approved', 'Rejected')),
    Priority VARCHAR(10) NOT NULL CHECK (Priority IN ('Low', 'Medium', 'High', 'Critical')),
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (Requester_ID) REFERENCES Users(ID)
);

-- Indent_Items Table (One-to-Many link to Indents)
CREATE TABLE Indent_Items (
    ID SERIAL PRIMARY KEY,
    Indent_ID INT NOT NULL,
    Item_Name VARCHAR(100) NOT NULL,
    Description TEXT,
    Quantity INT NOT NULL CHECK (Quantity > 0),
    Unit_Price DECIMAL(10, 2),
    FOREIGN KEY (Indent_ID) REFERENCES Indents(ID) ON DELETE CASCADE
);

-- Purchase_Orders Table
CREATE TABLE Purchase_Orders (
    ID SERIAL PRIMARY KEY,
    Indent_ID INT NOT NULL,
    Supplier_ID INT, -- Assuming a Suppliers table might exist, or just an ID for now
    Order_Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Delivery_Due_Date DATE,
    Status VARCHAR(20) NOT NULL CHECK (Status IN ('Issued', 'Pending_Delivery', 'Partially_Delivered', 'Completed', 'Cancelled')),
    Total_Amount DECIMAL(12, 2),
    FOREIGN KEY (Indent_ID) REFERENCES Indents(ID)
);

-- Stock_PWay Table (Inventory Master)
CREATE TABLE Stock_PWay (
    Item_Code VARCHAR(50) PRIMARY KEY,
    Description TEXT,
    Quantity_On_Hand INT NOT NULL DEFAULT 0 CHECK (Quantity_On_Hand >= 0),
    Location VARCHAR(100),
    Last_Updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Stock_Transactions Table (Audit Trail)
CREATE TABLE Stock_Transactions (
    ID SERIAL PRIMARY KEY,
    Item_Code VARCHAR(50) NOT NULL,
    Transaction_Type VARCHAR(10) NOT NULL CHECK (Transaction_Type IN ('Issue', 'Receipt')),
    Quantity INT NOT NULL CHECK (Quantity > 0),
    Reference_ID INT, -- Could be PO ID or Indent ID depending on context
    Reference_Type VARCHAR(20), -- 'Purchase_Order' or 'Indent'
    Transaction_Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Performed_By INT, -- User ID
    FOREIGN KEY (Item_Code) REFERENCES Stock_PWay(Item_Code),
    FOREIGN KEY (Performed_By) REFERENCES Users(ID)
);
