import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { DataTable } from "react-native-paper";
import { colors } from "../../constants/colors";
import TextField from "../customText/TextField";

const CustomTable = ({ headers, data, style }) => {
  const [page, setPage] = useState(0);
  const [numberOfItemsPerPageList] = useState([2, 4, 6]);
  const [itemsPerPage, onItemsPerPageChange] = useState(
    numberOfItemsPerPageList[0]
  );

  const from = page * itemsPerPage;
  const to = Math.min((page + 1) * itemsPerPage, data.length);

  useEffect(() => {
    setPage(0);
  }, [itemsPerPage]);

  return (
    <View style={[styles.tableContainer, style]}>
      <ScrollView horizontal>
        <DataTable>
          <DataTable.Header style={styles.tableHeader}>
            {headers.map((header: any, index: number) => (
              <DataTable.Title key={index} style={styles.tableTitle}>
                <TextField
                  text={header}
                  color={colors.blackColor}
                  fontSize={16}
                  fontWeight="700"
                  alignSelf="center"
                />
              </DataTable.Title>
            ))}
          </DataTable.Header>
          <ScrollView>
            {data.slice(from, to).map((item, index) => (
              <DataTable.Row key={index} style={styles.tableRow}>
                {Object.values(item).map((value, idx) => (
                  <DataTable.Cell key={idx} style={styles.tableCell}>
                    <Text style={styles.cellText}>{value}</Text>
                  </DataTable.Cell>
                ))}
              </DataTable.Row>
            ))}
          </ScrollView>
        </DataTable>
      </ScrollView>
      <DataTable.Pagination
        paginationControlRippleColor={"red"}
        page={page}
        numberOfPages={Math.ceil(data.length / itemsPerPage)}
        onPageChange={(page) => setPage(page)}
        label={`${from + 1}-${to} of ${data.length}`}
        numberOfItemsPerPageList={numberOfItemsPerPageList}
        numberOfItemsPerPage={itemsPerPage}
        onItemsPerPageChange={onItemsPerPageChange}
        showFastPaginationControls
        selectPageDropdownLabel={"Rows per page"}
        style={styles.pagination} // Apply custom style
      />
    </View>
  );
};

const styles = StyleSheet.create({
  tableContainer: {
    backgroundColor: colors.primaryColor,
    // borderRadius: 8,
    // overflow: "hidden",
    elevation: 2,
    shadowColor: colors.blackColor,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 10,
  },
  tableHeader: {
    backgroundColor: colors.primaryColor,
  },
  tableTitle: {
    width: 100,
    // flex: 1,
    alignItems: "center", // Ensure alignment
    // justifyContent: "center", // Center vertically
    paddingHorizontal: 10,
  },
  tableRow: {
    backgroundColor: colors.primaryColor,
  },
  tableCell: {
    flex: 1,
    alignItems: "center", // Ensure alignment
    justifyContent: "center", // Center vertically
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  headerText: {
    color: colors.primaryColor,
    fontWeight: "bold",
  },
  cellText: {
    color: colors.blackColor,
    width: 100,
  },
  pagination: {
    color: colors.blackColor, // Set the text color to black
  },
});

export default CustomTable;
